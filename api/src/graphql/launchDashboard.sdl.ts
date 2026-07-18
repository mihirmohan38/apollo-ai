export const schema = gql`
  type Practice {
    id: String!
    name: String!
    ownerName: String!
    specialty: String!
    location: String!
    launchPhase: String!
    daysToTarget: Int!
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

  type PayerApplication {
    id: String!
    payerName: String!
    state: String!
    statusLabel: String!
    daysInState: Int!
    expectedDays: Int!
    nextAction: String!
    needsAttention: Boolean!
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
  }

  type ActivityEvent {
    id: String!
    actor: String!
    action: String!
    detail: String!
    createdAt: DateTime!
  }

  type LaunchDashboard {
    practice: Practice!
    agents: [AgentDefinition!]!
    payerApplications: [PayerApplication!]!
    approvalItems: [ApprovalItem!]!
    recentRuns: [AgentRun!]!
    activityEvents: [ActivityEvent!]!
  }

  input LaunchAgentInput {
    practiceId: String!
    agentSlug: String!
    prompt: String!
  }

  type Query {
    launchDashboard: LaunchDashboard @skipAuth
  }

  type Mutation {
    launchAgent(input: LaunchAgentInput!): AgentRun! @skipAuth
  }
`
