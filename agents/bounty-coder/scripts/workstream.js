#!/usr/bin/env node
// Per-workstream checkout guard for BountyCoder.
//
// A workstream is identified by the verified origin of a delegation message: the
// Bounty Lead agent session that sent it, as recorded by the host in this session's
// inbound.db (`source_session_id`). It is never taken from text in the message.
// Each origin is bound to exactly one task folder, and no two origins can share one.
//
// Usage (all commands need BOUNTY_CODER_WORKSPACE_DIR, an absolute path):
//   node workstream.js origin      --message <id>
//   node workstream.js resolve     --message <id>
//   node workstream.js create      --message <id> --lead <name> --task <name> --repo <owner/name>
//   node workstream.js adopt       --message <id> --lead <name> --task <name> --repo <owner/name>
//   node workstream.js assert-path --message <id> --path <dir>
//
// `<id>` is the message id shown on the inbound <message> tag (inbound.db `seq`).
// Exit codes: 0 ok, 2 usage or environment error, 3 unverified origin,
// 4 no workstream bound to this origin, 5 path outside the bound workstream.
//
// This is a guard, not a sandbox: it stops BountyCoder from mixing workstreams but
// does not stop a process in the same container from reading another folder.

'use strict'

const fs = require('node:fs')
const path = require('node:path')
const { execFileSync } = require('node:child_process')
const { DatabaseSync } = require('node:sqlite')

// Agent group of the Bounty Lead (BountyAdmin); the only origin that may delegate. See docs/pilot-setup.md.
const BOUNTY_LEAD_AGENT_GROUP_ID = 'ag-1784707174734-ucaju3'
const DEFAULT_INBOUND_DB_PATH = '/workspace/inbound.db'
const REGISTRY_FILE_NAME = 'workstreams.json'
const SAFE_NAME_PATTERN = /^[a-z0-9][a-z0-9-]*$/
const REPO_PATTERN = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/

class GuardError extends Error {
  constructor(message, exitCode) {
    super(message)
    this.exitCode = exitCode
  }
}

// Parses `--flag value` pairs after the command name into an object.
function parseFlags(argumentList) {
  const flags = {}
  for (let index = 0; index < argumentList.length; index += 2) {
    const flagName = argumentList[index]
    const flagValue = argumentList[index + 1]
    if (!flagName.startsWith('--') || flagValue === undefined) {
      throw new GuardError(`Bad arguments near "${flagName}"`, 2)
    }
    flags[flagName.slice(2)] = flagValue
  }
  return flags
}

function requireFlag(flags, flagName) {
  if (!flags[flagName]) throw new GuardError(`Missing --${flagName}`, 2)
  return flags[flagName]
}

// The workspace directory must be explicit and absolute so a run never lands in an unintended folder.
function readWorkspaceDir() {
  const workspaceDir = process.env.BOUNTY_CODER_WORKSPACE_DIR
  if (!workspaceDir || !path.isAbsolute(workspaceDir)) {
    throw new GuardError('BOUNTY_CODER_WORKSPACE_DIR must be set to an absolute path', 2)
  }
  return workspaceDir
}

// Reads the host-recorded origin of one message and rejects anything not sent by the Bounty Lead agent.
function readVerifiedOrigin(messageId) {
  const inboundDbPath = process.env.BOUNTY_CODER_INBOUND_DB || DEFAULT_INBOUND_DB_PATH
  const inboundDb = new DatabaseSync(inboundDbPath, { readOnly: true })
  const messageRow = inboundDb
    .prepare('SELECT kind, channel_type, platform_id, thread_id, source_session_id FROM messages_in WHERE seq = ?')
    .get(Number(messageId))
  inboundDb.close()

  if (!messageRow) throw new GuardError(`Message ${messageId} not found in ${inboundDbPath}`, 3)
  const sentByBountyLeadAgent =
    messageRow.kind === 'chat' &&
    messageRow.channel_type === 'agent' &&
    messageRow.platform_id === BOUNTY_LEAD_AGENT_GROUP_ID &&
    Boolean(messageRow.source_session_id)
  if (!sentByBountyLeadAgent) {
    throw new GuardError(
      `Message ${messageId} is not from a Bounty Lead agent session ` +
        `(kind=${messageRow.kind}, channel=${messageRow.channel_type}, from=${messageRow.platform_id}, ` +
        `source session=${messageRow.source_session_id})`,
      3,
    )
  }
  return { originKey: `lead-session:${messageRow.source_session_id}`, ...messageRow }
}

function loadRegistry(workspaceDir) {
  const registryPath = path.join(workspaceDir, REGISTRY_FILE_NAME)
  if (!fs.existsSync(registryPath)) return {}
  return JSON.parse(fs.readFileSync(registryPath, 'utf8'))
}

// Writes through a temporary file so an interrupted run cannot leave a half-written registry.
function saveRegistry(workspaceDir, registry) {
  const registryPath = path.join(workspaceDir, REGISTRY_FILE_NAME)
  const temporaryPath = `${registryPath}.tmp`
  fs.writeFileSync(temporaryPath, JSON.stringify(registry, null, 2) + '\n')
  fs.renameSync(temporaryPath, registryPath)
}

function requireBoundWorkstream(registry, originKey) {
  const workstream = registry[originKey]
  if (!workstream) {
    throw new GuardError(`NO_WORKSTREAM: nothing is bound to origin ${originKey}. Do nothing and report to the Lead.`, 4)
  }
  return workstream
}

// Binds an origin to a workstream folder. `create` clones a new checkout on the first approved
// assignment; `adopt` binds a checkout that already exists, for work started before this guard.
function bindWorkstream(workspaceDir, origin, flags, shouldAdoptExisting) {
  const leadName = requireFlag(flags, 'lead')
  const taskName = requireFlag(flags, 'task')
  const repoFullName = requireFlag(flags, 'repo')
  if (!SAFE_NAME_PATTERN.test(leadName) || !SAFE_NAME_PATTERN.test(taskName)) {
    throw new GuardError('--lead and --task must be lowercase letters, digits and hyphens', 2)
  }
  if (!REPO_PATTERN.test(repoFullName)) throw new GuardError('--repo must look like owner/name', 2)

  fs.mkdirSync(workspaceDir, { recursive: true })
  const registry = loadRegistry(workspaceDir)
  if (registry[origin.originKey]) {
    throw new GuardError(`Origin ${origin.originKey} is already bound to ${registry[origin.originKey].taskPath}`, 2)
  }
  const taskPath = path.join(workspaceDir, leadName, taskName)
  const checkoutPath = path.join(taskPath, 'repo')
  const isFolderBoundToOtherOrigin = Object.values(registry).some((bound) => bound.taskPath === taskPath)
  if (isFolderBoundToOtherOrigin) {
    throw new GuardError(`${taskPath} already belongs to another workstream`, 2)
  }

  if (shouldAdoptExisting) {
    if (!fs.existsSync(path.join(checkoutPath, '.git'))) {
      throw new GuardError(`No existing checkout at ${checkoutPath} to adopt`, 2)
    }
  } else {
    if (fs.existsSync(taskPath)) throw new GuardError(`${taskPath} already exists; use adopt only if the Lead confirmed it`, 2)
    fs.mkdirSync(taskPath, { recursive: true })
    execFileSync('git', ['clone', '--quiet', `https://github.com/${repoFullName}.git`, checkoutPath], {
      stdio: 'inherit',
      env: { ...process.env, GIT_SSL_CAINFO: process.env.GIT_SSL_CAINFO || '/tmp/onecli-combined-ca.pem' },
    })
  }

  const workstream = {
    originKey: origin.originKey,
    leadName,
    taskName,
    repo: repoFullName,
    taskPath,
    checkoutPath,
    createdFromMessage: Number(flags.message),
    adoptedExistingCheckout: shouldAdoptExisting,
    createdAt: new Date().toISOString(),
  }
  registry[origin.originKey] = workstream
  saveRegistry(workspaceDir, registry)
  return workstream
}

// Fails unless the path, after resolving links, sits inside the workstream bound to the origin.
function assertPathInsideWorkstream(workstream, candidatePath) {
  const resolvedCandidate = fs.realpathSync(candidatePath)
  const resolvedTaskPath = fs.realpathSync(workstream.taskPath)
  const isInsideTask =
    resolvedCandidate === resolvedTaskPath || resolvedCandidate.startsWith(resolvedTaskPath + path.sep)
  if (!isInsideTask) {
    throw new GuardError(`${resolvedCandidate} is outside workstream ${workstream.taskPath}`, 5)
  }
}

function main() {
  const [commandName, ...argumentList] = process.argv.slice(2)
  const flags = parseFlags(argumentList)
  const workspaceDir = readWorkspaceDir()
  const origin = readVerifiedOrigin(requireFlag(flags, 'message'))

  if (commandName === 'origin') {
    console.log(JSON.stringify(origin, null, 2))
  } else if (commandName === 'resolve') {
    console.log(JSON.stringify(requireBoundWorkstream(loadRegistry(workspaceDir), origin.originKey), null, 2))
  } else if (commandName === 'create' || commandName === 'adopt') {
    console.log(JSON.stringify(bindWorkstream(workspaceDir, origin, flags, commandName === 'adopt'), null, 2))
  } else if (commandName === 'assert-path') {
    const workstream = requireBoundWorkstream(loadRegistry(workspaceDir), origin.originKey)
    assertPathInsideWorkstream(workstream, requireFlag(flags, 'path'))
    console.log('ok')
  } else {
    throw new GuardError('Unknown command. Use origin, resolve, create, adopt or assert-path.', 2)
  }
}

try {
  main()
} catch (error) {
  console.error(error.message)
  process.exit(error instanceof GuardError ? error.exitCode : 2)
}
