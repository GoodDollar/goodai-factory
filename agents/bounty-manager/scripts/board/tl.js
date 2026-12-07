const SUB=`__typename ... on Issue{number title state repository{nameWithOwner}} ... on PullRequest{number title state repository{nameWithOwner}}`;
const common=[
 `... on AssignedEvent{createdAt actor{login} assignee{... on User{login} ... on Bot{login}}}`,
 `... on UnassignedEvent{createdAt actor{login} assignee{... on User{login} ... on Bot{login}}}`,
 `... on LabeledEvent{createdAt actor{login} label{name}}`,
 `... on UnlabeledEvent{createdAt actor{login} label{name}}`,
 `... on CrossReferencedEvent{createdAt actor{login} willCloseTarget isCrossRepository source{${SUB}} target{${SUB}}}`,
 `... on ConnectedEvent{createdAt actor{login} source{${SUB}} subject{${SUB}}}`,
 `... on DisconnectedEvent{createdAt actor{login} source{${SUB}} subject{${SUB}}}`,
 `... on ClosedEvent{createdAt actor{login} closer{... on PullRequest{number repository{nameWithOwner}}}}`,
 `... on ReopenedEvent{createdAt actor{login}}`,
 `... on RenamedTitleEvent{createdAt actor{login} previousTitle currentTitle}`,
 `... on MarkedAsDuplicateEvent{createdAt actor{login}}`,
];
const issueOnly=[
 `... on SubIssueAddedEvent{createdAt actor{login} subIssue{... on Issue{number repository{nameWithOwner}}}}`,
 `... on SubIssueRemovedEvent{createdAt actor{login} subIssue{... on Issue{number repository{nameWithOwner}}}}`,
 `... on ParentIssueAddedEvent{createdAt actor{login} parent{... on Issue{number repository{nameWithOwner}}}}`,
 `... on ParentIssueRemovedEvent{createdAt actor{login} parent{... on Issue{number repository{nameWithOwner}}}}`,
 `... on TransferredEvent{createdAt actor{login}}`,
];
const prOnly=[
 `... on MergedEvent{createdAt actor{login} mergeRefName}`,
 `... on ReadyForReviewEvent{createdAt actor{login}}`,
 `... on ConvertToDraftEvent{createdAt actor{login}}`,
 `... on ReviewRequestedEvent{createdAt actor{login} requestedReviewer{... on User{login} ... on Team{slug}}}`,
 `... on ReviewRequestRemovedEvent{createdAt actor{login}}`,
 `... on ReviewDismissedEvent{createdAt actor{login} review{state}}`,
];
const TYPES_I=["ASSIGNED_EVENT","UNASSIGNED_EVENT","LABELED_EVENT","UNLABELED_EVENT","CROSS_REFERENCED_EVENT","CONNECTED_EVENT","DISCONNECTED_EVENT","CLOSED_EVENT","REOPENED_EVENT","SUB_ISSUE_ADDED_EVENT","SUB_ISSUE_REMOVED_EVENT","PARENT_ISSUE_ADDED_EVENT","PARENT_ISSUE_REMOVED_EVENT","RENAMED_TITLE_EVENT","MARKED_AS_DUPLICATE_EVENT","TRANSFERRED_EVENT"];
const TYPES_P=["ASSIGNED_EVENT","UNASSIGNED_EVENT","LABELED_EVENT","UNLABELED_EVENT","CROSS_REFERENCED_EVENT","CONNECTED_EVENT","DISCONNECTED_EVENT","CLOSED_EVENT","REOPENED_EVENT","MERGED_EVENT","READY_FOR_REVIEW_EVENT","CONVERT_TO_DRAFT_EVENT","REVIEW_REQUESTED_EVENT","REVIEW_REQUEST_REMOVED_EVENT","REVIEW_DISMISSED_EVENT","RENAMED_TITLE_EVENT","MARKED_AS_DUPLICATE_EVENT"];
module.exports={
 TL_ISSUE: "__typename " + [...common,...issueOnly].join("\n"),
 TL_PR: "__typename " + [...common,...prOnly].join("\n"),
 TYPES_I, TYPES_P,
};
