export const schema = gql`
  type Practice {
    id: String!
    name: String!
    ownerName: String!
    specialty: String!
    location: String!
    launchPhase: String!
    daysToTarget: Int!
    simDay: Int!
  }

  type AgentDefinition {
    id: String!
    slug: String!
    name: String!
    purpose: String!
    status: String!
    autonomy: String!
    requiresApproval: Boolean!
    model: String
  }

  type AgentRun {
    id: String!
    status: String!
    prompt: String!
    result: String
    provider: String!
    model: String
    externalSessionId: String
    startedAt: DateTime
    completedAt: DateTime
    createdAt: DateTime!
    agentDefinition: AgentDefinition!
  }

  "The SLA clock shown under a payer column."
  type PayerClock {
    "statutory | informational | none"
    type: String!
    "e.g. 'statutory SB 1291' or 'typical 15–90 days'"
    label: String!
    "Days until the SLA target from submit; negative when overdue; null pre-submit."
    daysRemaining: Int
    "Days elapsed since the application was submitted."
    daysElapsed: Int!
    overdue: Boolean!
  }

  type PayerApplication {
    id: String!
    payerName: String!
    state: String!
    statusLabel: String!
    daysInState: Int!
    expectedDays: Int!
    nextAction: String!
    needsAttention: Boolean!
    slaType: String!
    submittedAtDay: Int
    "JSON-safe assembled artifact; submissions represented here are still mocked."
    artifactJson: String
    "Ordered trail of states this application has already left."
    pastStates: [String!]!
    clock: PayerClock!
  }

  type ApprovalItem {
    id: String!
    agentSlug: String!
    title: String!
    summary: String!
    evidence: String!
    confidence: Int!
    priority: String!
    status: String!
    dueAt: DateTime
    touchId: String
    cardType: String!
    minutesEst: Int!
    decision: String
  }

  type EvalRecordEvidence {
    id: String!
    approvalItemId: String!
    title: String!
    touchId: String
    decision: String!
    surface: String!
    reasonCode: String!
    agentOutputJson: String!
    correctedJson: String!
    createdAt: DateTime!
  }

  "The headline physician-time stat (deliverable 6)."
  type TouchMeter {
    touchesDone: Int!
    touchesTotal: Int!
    minutesSpent: Int!
  }

  type RecentTransition {
    id: String!
    payerName: String!
    fromState: String!
    event: String!
    toState: String!
    simDay: Int!
    actor: String!
    createdAt: DateTime!
  }

  type ActivityEvent {
    id: String!
    actor: String!
    action: String!
    detail: String!
    createdAt: DateTime!
  }

  type ChatMessage {
    id: String!
    role: String!
    content: String!
    createdAt: DateTime!
  }

  "Small polling receipt for the durable chief-of-staff turn."
  type ChatStatus {
    running: Boolean!
    lastRunId: String
    lastRunStatus: String
  }

  type LaunchDashboard {
    practice: Practice!
    agents: [AgentDefinition!]!
    payerApplications: [PayerApplication!]!
    approvalItems: [ApprovalItem!]!
    pendingApprovalItems: [ApprovalItem!]!
    touchMeter: TouchMeter!
    recentTransitions: [RecentTransition!]!
    recentRuns: [AgentRun!]!
    activityEvents: [ActivityEvent!]!
    chatMessages: [ChatMessage!]!
    recentEvalRecords: [EvalRecordEvidence!]!
    "Labeled NPPES/OIG/SAM result persisted in the practice graph."
    verificationJson: String!
    chatStatus: ChatStatus!
  }

  input LaunchAgentInput {
    practiceId: String!
    agentSlug: String!
    prompt: String!
  }

  input SendChatMessageInput {
    practiceId: String!
    content: String!
  }

  enum ApprovalDecision {
    APPROVE
    EDIT
    REJECT
  }

  enum ApprovalReasonCode {
    INCORRECT_DATA
    MISSING_CONTEXT
    OUTDATED_EVIDENCE
    UNSAFE_OR_UNAUTHORIZED
    PREFER_DIFFERENT_ACTION
    OTHER
  }

  input DecideApprovalItemInput {
    approvalItemId: String!
    decision: ApprovalDecision!
    reasonCode: ApprovalReasonCode
    correctedJson: String
  }

  type Query {
    launchDashboard: LaunchDashboard @skipAuth
  }

  type Mutation {
    launchAgent(input: LaunchAgentInput!): AgentRun! @skipAuth
    "Persist a user message, run one chief-of-staff turn, and persist the reply."
    sendChatMessage(input: SendChatMessageInput!): LaunchDashboard! @skipAuth
    "Record the physician decision and resume the durable chief-of-staff turn."
    decideApprovalItem(input: DecideApprovalItemInput!): LaunchDashboard! @skipAuth
    "Advance the sim clock and fire due payer events."
    advanceTime(days: Int!): LaunchDashboard! @skipAuth
    "Wipe and reseed the demo workspace."
    resetDemo: LaunchDashboard! @skipAuth
    "Dev-only: fast-forward a payer to SUBMITTED, bypassing touch gates."
    devSubmitApplication(payer: String!): LaunchDashboard! @skipAuth
  }
`
