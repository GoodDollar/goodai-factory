#!/bin/sh
# Idempotent, unprivileged QA tool setup: playwright-core (driven with the system Chromium), viem (test signer) and Foundry's anvil.
# Usage: setup-qa-tools.sh [tools-dir]   (default /workspace/agent/qa-tools). Prints what is available and whether the browser sandbox works.
set -eu
TOOLS="${1:-/workspace/agent/qa-tools}"
FOUNDRY_VERSION="${FOUNDRY_VERSION:-}"
CHROMIUM="${QA_CHROMIUM:-$(command -v chromium || command -v chromium-browser || true)}"
mkdir -p "$TOOLS/bin"
cd "$TOOLS"

if [ ! -d node_modules/playwright-core ] || [ ! -d node_modules/viem ]; then
  [ -f package.json ] || npm init -y >/dev/null
  npm install playwright-core viem
fi
echo "playwright-core $(node -p "require('playwright-core/package.json').version")"
echo "viem $(node -p "require('viem/package.json').version")"

if [ ! -x bin/anvil ]; then
  if [ -z "$FOUNDRY_VERSION" ]; then
    FOUNDRY_VERSION=$(curl -sL -o /dev/null -w '%{url_effective}' https://github.com/foundry-rs/foundry/releases/latest | sed 's#.*/tag/##')
  fi
  case "$(uname -m)" in x86_64) ARCH=amd64 ;; aarch64|arm64) ARCH=arm64 ;; *) echo "unsupported arch" >&2; exit 2 ;; esac
  curl -sL -o foundry.tgz "https://github.com/foundry-rs/foundry/releases/download/$FOUNDRY_VERSION/foundry_${FOUNDRY_VERSION}_linux_${ARCH}.tar.gz"
  tar xzf foundry.tgz -C bin anvil cast
  rm -f foundry.tgz
fi
bin/anvil --version | head -1

if [ -z "$CHROMIUM" ]; then echo "chromium: MISSING (host must provide it)"; exit 3; fi
echo "chromium: $CHROMIUM ($("$CHROMIUM" --version))"
cat > sandbox-check.js <<'JS'
const { chromium } = require('playwright-core')
chromium.launch({ executablePath: process.argv[2], headless: true, chromiumSandbox: true })
  .then(async b => { await b.close(); console.log('browser sandbox: OK') })
  .catch(() => { console.log('browser sandbox: UNAVAILABLE (do not use --no-sandbox; return Blocked and report it)'); process.exit(4) })
JS
node sandbox-check.js "$CHROMIUM"
