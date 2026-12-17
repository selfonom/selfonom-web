import {
  Activity, ArrowDown, ArrowRight, Bot, Check, CircleDollarSign, Clock3,
  Code2, Database, Github, KeyRound, LockKeyhole, Network,
  RefreshCw, ShieldCheck, SlidersHorizontal, Wallet, Workflow,
} from 'lucide-react';
import './PublicTopicContent.css';

export type TopicStep = {
  title: string;
  detail: string;
  icon: keyof typeof topicIcons;
};

export type TopicRow = {
  area: string;
  detail: string;
  state: string;
};

export type TopicDetails = {
  story: string;
  flowTitle: string;
  flowDescription: string;
  steps: TopicStep[];
  tableTitle: string;
  tableDescription: string;
  rows: TopicRow[];
  related: Array<{ label: string; href: string }>;
};

const topicIcons = {
  activity: Activity,
  agent: Bot,
  approval: Check,
  clock: Clock3,
  code: Code2,
  database: Database,
  dollars: CircleDollarSign,
  github: Github,
  key: KeyRound,
  lock: LockKeyhole,
  network: Network,
  refresh: RefreshCw,
  settings: SlidersHorizontal,
  shield: ShieldCheck,
  wallet: Wallet,
  workflow: Workflow,
} as const;

export const topicDetails: Record<string, TopicDetails> = {
  '/self-agent': {
    story: 'A Self-Agent is a personal dashboard tied to one authenticated GitHub owner. Its repository holds the agent’s identity and website, while the Selfonom API retains owner-scoped settings and runtime records.',
    flowTitle: 'From GitHub identity to a verified dashboard',
    flowDescription: 'Provisioning is staged and resumable. The setup is not complete until the repository and Pages site are independently verified.',
    steps: [
      { title: 'Connect GitHub', detail: 'Authenticate with the GitHub account that will own the agent.', icon: 'github' },
      { title: 'Create identity', detail: 'Save one owner-scoped agent record and its stable wallet addresses.', icon: 'agent' },
      { title: 'Provision dashboard', detail: 'Create the repository and publish the standalone dashboard files.', icon: 'code' },
      { title: 'Verify deployment', detail: 'Check the Pages URL before reporting the agent as deployed.', icon: 'approval' },
    ],
    tableTitle: 'What belongs to each agent',
    tableDescription: 'These records share one agent identity but stay separated by owner and agent ID.',
    rows: [
      { area: 'Identity', detail: 'Name, slug, numeric GitHub owner, and provisioning state.', state: 'Persisted in the API' },
      { area: 'GitHub home', detail: 'Dedicated repository and the standalone Pages dashboard.', state: 'Verified during provisioning' },
      { area: 'Wallet addresses', detail: 'A shared EVM address and a separate Solana address.', state: 'Provisioned when encryption settings are available' },
      { area: 'Runtime data', detail: 'Conversations, strategy drafts, schedules, settings, and activity.', state: 'Owner-scoped records' },
    ],
    related: [{ label: 'Self Intelligence', href: '/self-intelligence' }, { label: 'Agent Runtime', href: '/agent-runtime' }, { label: 'Agent Directory', href: '/agents' }],
  },
  '/self-intelligence': {
    story: 'Self Intelligence turns an instruction into a provider request and a response. Provider choice is explicit; saved user keys are encrypted server-side and never returned to the browser.',
    flowTitle: 'How an agent response is produced',
    flowDescription: 'The reasoning step is separate from network signing. A response is not proof that an external action or transaction occurred.',
    steps: [
      { title: 'Read instructions', detail: 'Load the conversation and agent-level preferences.', icon: 'agent' },
      { title: 'Select provider', detail: 'Use Selfonom-managed intelligence or the configured user provider.', icon: 'settings' },
      { title: 'Generate response', detail: 'Send the request to the selected model adapter.', icon: 'workflow' },
      { title: 'Persist result', detail: 'Save the assistant response to the agent conversation.', icon: 'database' },
    ],
    tableTitle: 'Provider configuration',
    tableDescription: 'Users can select a provider and manage its credential without exposing the saved value.',
    rows: [
      { area: 'Selfonom-managed', detail: 'Uses the configured Replit OpenAI integration.', state: 'Default provider path' },
      { area: 'OpenAI', detail: 'User-supplied API credential and model selection.', state: 'Encrypted per agent' },
      { area: 'Claude and Gemini', detail: 'Anthropic and Google provider credentials and models.', state: 'Encrypted per agent' },
      { area: 'Compatible API', detail: 'A compatible endpoint and model selected by the user.', state: 'Validated and encrypted when configured' },
    ],
    related: [{ label: 'AI Chat', href: '/ai-chat' }, { label: 'Agent Settings', href: '/self-intelligence' }, { label: 'Security & Architecture', href: '/security' }],
  },
  '/self-vault': {
    story: 'Self-Vault is the product’s planned capital-management layer. It is intended to organize deposits, withdrawals, allocation, collateral, and portfolio activity under explicit permissions.',
    flowTitle: 'A permissioned vault action',
    flowDescription: 'This diagram describes the intended review boundary. Vault contracts and live deposit or withdrawal actions are not currently enabled.',
    steps: [
      { title: 'Define limits', detail: 'The owner sets the allowed assets, amounts, and destinations.', icon: 'settings' },
      { title: 'Prepare proposal', detail: 'The agent explains the requested allocation or withdrawal.', icon: 'agent' },
      { title: 'Review and approve', detail: 'The owner reviews the transaction preview before signing.', icon: 'approval' },
      { title: 'Verify result', detail: 'A verified adapter would confirm the onchain receipt.', icon: 'shield' },
    ],
    tableTitle: 'Self-Vault scope',
    tableDescription: 'The distinction between the product direction and current implementation is explicit.',
    rows: [
      { area: 'Deposits and withdrawals', detail: 'Move supported assets into or out of a vault contract.', state: 'Not enabled' },
      { area: 'Liquidity allocation', detail: 'Allocate capital only to verified, permitted strategies.', state: 'Not enabled' },
      { area: 'Trading collateral', detail: 'Track collateral exposure and owner-approved limits.', state: 'Not enabled' },
      { area: 'Portfolio activity', detail: 'Reconcile verified vault events and current balances.', state: 'No vault event indexer yet' },
    ],
    related: [{ label: 'Supported Networks', href: '/networks' }, { label: 'DeFi Operations', href: '/defi-operations' }, { label: 'Security & Architecture', href: '/security' }],
  },
  '/agent-runtime': {
    story: 'The runtime keeps agent records available beyond one browser session. It stores conversations and scheduled tasks, and it can run AI-only prompts through the selected provider.',
    flowTitle: 'A scheduled task lifecycle',
    flowDescription: 'A durable scheduler claims due tasks, records the result, and retries provider failures. Current scheduled tasks cannot call tools or execute transactions.',
    steps: [
      { title: 'Save task', detail: 'Store an instruction, interval, and IANA time zone.', icon: 'clock' },
      { title: 'Wait until due', detail: 'The worker claims one due task from the persistent queue.', icon: 'database' },
      { title: 'Run prompt', detail: 'Ask the chosen intelligence provider for a report.', icon: 'agent' },
      { title: 'Save outcome', detail: 'Persist the report, next run, and any safe error state.', icon: 'activity' },
    ],
    tableTitle: 'Runtime records',
    tableDescription: 'The browser is a client for persisted state, not the only place the agent exists.',
    rows: [
      { area: 'Conversations', detail: 'Messages and assistant replies associated with an agent.', state: 'Persisted' },
      { area: 'Schedules', detail: 'Hourly, daily, or weekly AI-only prompt tasks.', state: 'Persisted with retries' },
      { area: 'Strategy drafts', detail: 'Saved configuration and description for later review.', state: 'Persisted; not executed' },
      { area: 'Activity events', detail: 'Provisioning, settings, chat, automation, and MCP events.', state: 'Owner-visible audit feed' },
    ],
    related: [{ label: 'Automation', href: '/automation' }, { label: 'Activity', href: '/activity' }, { label: 'AI Chat', href: '/ai-chat' }],
  },
  '/ai-chat': {
    story: 'AI Chat is the agent’s persistent conversation surface. It uses the selected intelligence provider, saves user and assistant messages, and keeps financial actions outside ordinary chat.',
    flowTitle: 'A message from prompt to saved reply',
    flowDescription: 'Provider output is treated as text until a separate, verified capability returns a result.',
    steps: [
      { title: 'Choose conversation', detail: 'Open an existing thread or create a new one.', icon: 'database' },
      { title: 'Send instruction', detail: 'Store the user message against the authenticated agent.', icon: 'agent' },
      { title: 'Generate reply', detail: 'Use the configured provider without exposing its key.', icon: 'workflow' },
      { title: 'Save transcript', detail: 'Persist the response and record a safe activity event.', icon: 'activity' },
    ],
    tableTitle: 'Chat boundaries',
    tableDescription: 'These boundaries prevent a natural-language answer from being mistaken for execution.',
    rows: [
      { area: 'Conversation history', detail: 'Saved per agent and loaded through an owner session.', state: 'Available' },
      { area: 'Provider settings', detail: 'Uses the agent’s selected provider and model.', state: 'Configured in Agent Settings' },
      { area: 'Wallet operations', detail: 'Chat cannot sign or broadcast transactions.', state: 'Not exposed to chat' },
      { area: 'Tool actions', detail: 'A model response cannot claim an action without a verified API result.', state: 'Restricted' },
    ],
    related: [{ label: 'Self Intelligence', href: '/self-intelligence' }, { label: 'Agent Settings', href: '/self-intelligence' }, { label: 'MCP Integration', href: '/mcp-integration' }],
  },
  '/defi-operations': {
    story: 'DeFi Operations is the future action surface for permissioned swaps, bridges, liquidity, and related workflows. It must show an exact preview and require owner approval before any signing.',
    flowTitle: 'The required transaction safety path',
    flowDescription: 'No live DeFi adapter is currently enabled. The sequence below is the safety contract, not a claim that a transaction can be sent today.',
    steps: [
      { title: 'Choose a verified network', detail: 'Reject unknown chains and unsupported protocols.', icon: 'network' },
      { title: 'Build a preview', detail: 'Show recipient, contract, amount, fees, and simulation result.', icon: 'code' },
      { title: 'Request approval', detail: 'Require an explicit user confirmation for the exact payload.', icon: 'approval' },
      { title: 'Verify receipt', detail: 'Report success only after a verified onchain result.', icon: 'shield' },
    ],
    tableTitle: 'Execution readiness',
    tableDescription: 'Wallet addresses exist separately from the signing and protocol adapters required for DeFi.',
    rows: [
      { area: 'Native balances', detail: 'Current native-asset reads from configured RPC endpoints.', state: 'Available where RPC is reachable' },
      { area: 'Transaction simulation', detail: 'Preview gas, expected effects, and policy checks.', state: 'Not implemented' },
      { area: 'Secure signing', detail: 'Decrypt the selected wallet key and sign a reviewed payload.', state: 'Not implemented' },
      { area: 'Protocol actions', detail: 'Swap, bridge, liquidity, or perpetual execution.', state: 'No verified protocol adapters' },
    ],
    related: [{ label: 'Self-Vault', href: '/self-vault' }, { label: 'Strategies', href: '/strategies' }, { label: 'Supported Networks', href: '/networks' }],
  },
  '/strategies': {
    story: 'Strategies are structured drafts an owner can save, revise, and compare. A draft records intent and configuration; it does not imply a backtest, performance history, or automatic execution.',
    flowTitle: 'From strategy idea to saved draft',
    flowDescription: 'Each step is stored under the current agent and can be changed or deleted by its owner.',
    steps: [
      { title: 'Describe goal', detail: 'Name the strategy and state the outcome it should pursue.', icon: 'agent' },
      { title: 'Set preferences', detail: 'Choose a strategy type and risk preference.', icon: 'settings' },
      { title: 'Save draft', detail: 'Persist the configuration to the agent dashboard.', icon: 'database' },
      { title: 'Review later', detail: 'Edit or delete the draft; no transaction runs.', icon: 'refresh' },
    ],
    tableTitle: 'Strategy draft fields',
    tableDescription: 'Only values actually saved by the dashboard are shown.',
    rows: [
      { area: 'Name and description', detail: 'Human-readable purpose and decision boundaries.', state: 'Editable' },
      { area: 'Strategy type', detail: 'Portfolio review, risk monitoring, or allocation plan.', state: 'Saved configuration' },
      { area: 'Risk preference', detail: 'Low, medium, or high preference for later review.', state: 'Saved configuration' },
      { area: 'Execution history', detail: 'Verified trade and performance events.', state: 'Not available' },
    ],
    related: [{ label: 'Automation', href: '/automation' }, { label: 'DeFi Operations', href: '/defi-operations' }, { label: 'Agent Runtime', href: '/agent-runtime' }],
  },
  '/automation': {
    story: 'Automation schedules a prompt for recurring AI reports. Each task has an instruction, cadence, time zone, saved result, and retry status so its owner can pause or remove it.',
    flowTitle: 'A report schedule in four steps',
    flowDescription: 'Daily and weekly schedules retain their local wall-clock time. Current tasks run prompts only and cannot use a wallet or external tool.',
    steps: [
      { title: 'Write instructions', detail: 'Describe what the report should review and return.', icon: 'agent' },
      { title: 'Choose cadence', detail: 'Set hourly, daily, or weekly timing and a time zone.', icon: 'clock' },
      { title: 'Activate task', detail: 'The scheduler claims the task when its next run is due.', icon: 'workflow' },
      { title: 'Review report', detail: 'Read the saved result or pause future runs.', icon: 'activity' },
    ],
    tableTitle: 'Automation controls',
    tableDescription: 'The dashboard reports the actual saved task state and last provider outcome.',
    rows: [
      { area: 'Schedule', detail: 'Cadence, time zone, next run, and most recent run.', state: 'Persisted' },
      { area: 'Latest report', detail: 'The provider response saved for the last successful run.', state: 'Persisted with length limit' },
      { area: 'Retries', detail: 'Transient provider errors are retried; repeated errors require review.', state: 'Worker-managed' },
      { area: 'External actions', detail: 'Wallet, protocol, and connected-tool operations.', state: 'Not available to scheduled prompts' },
    ],
    related: [{ label: 'Agent Runtime', href: '/agent-runtime' }, { label: 'Activity', href: '/activity' }, { label: 'Strategies', href: '/strategies' }],
  },
  '/cross-chain': {
    story: 'Cross-chain support starts with a separate network registry and network-specific RPC configuration. Wallet and protocol actions remain disabled until their adapters have been implemented and verified.',
    flowTitle: 'How a network request is resolved',
    flowDescription: 'A configured endpoint is not enough to mark a network as supported. Selfonom checks capability and RPC state separately.',
    steps: [
      { title: 'Select network', detail: 'Identify the exact chain instead of using a shared fallback.', icon: 'network' },
      { title: 'Resolve endpoint', detail: 'Use the network default or the owner’s saved override.', icon: 'settings' },
      { title: 'Check identity', detail: 'Validate chain identity and protect against unsafe hosts.', icon: 'shield' },
      { title: 'Gate capability', detail: 'Only verified adapters can expose a network action.', icon: 'approval' },
    ],
    tableTitle: 'Network matrix',
    tableDescription: 'These are configured targets, not a claim that every wallet or protocol operation is live.',
    rows: [
      { area: 'Robinhood Chain', detail: 'EVM network; ETH gas asset.', state: 'Coming soon; execution adapter not verified' },
      { area: 'Base and Ethereum', detail: 'EVM networks; ETH gas asset.', state: 'Coming soon; execution adapter not verified' },
      { area: 'Elysium', detail: 'EVM chain 99901; HYPE gas asset.', state: 'Coming soon; execution adapter not verified' },
      { area: 'BNB Smart Chain', detail: 'EVM chain 56; BNB gas asset.', state: 'Coming soon; execution adapter not verified' },
      { area: 'Solana', detail: 'Non-EVM network; SOL gas asset; Helius default endpoint.', state: 'Coming soon; chain-specific signing not verified' },
    ],
    related: [{ label: 'Supported Networks', href: '/networks' }, { label: 'Self-Vault', href: '/self-vault' }, { label: 'Security & Architecture', href: '/security' }],
  },
  '/mcp-integration': {
    story: 'MCP exposes a small set of agent data to clients that the owner authorizes. Tokens are scoped, shown once, stored as hashes, expire, and can be revoked.',
    flowTitle: 'A scoped MCP read request',
    flowDescription: 'The current server is stateless and POST-only. It offers read tools, not transaction submission or write access.',
    steps: [
      { title: 'Issue token', detail: 'Choose profile, portfolio, or activity read scopes.', icon: 'key' },
      { title: 'Configure client', detail: 'Use POST /api/mcp/{agentId} with the issued bearer token.', icon: 'code' },
      { title: 'Check scope', detail: 'The server verifies expiry, revocation, rate limit, and requested tool.', icon: 'shield' },
      { title: 'Return data', detail: 'Respond with current profile, balances, or recent activity.', icon: 'database' },
    ],
    tableTitle: 'Available read scopes',
    tableDescription: 'A client receives only the data permitted by its token.',
    rows: [
      { area: 'profile:read', detail: 'Agent identity and public repository or website links.', state: 'Read-only' },
      { area: 'portfolio:read', detail: 'Current native balances from configured network RPCs.', state: 'Unpriced values remain explicit' },
      { area: 'activity:read', detail: 'Recent owner-audited activity summaries.', state: 'Read-only' },
      { area: 'Write or transaction scope', detail: 'Changes, signing, or broadcast tools.', state: 'Not offered' },
    ],
    related: [{ label: 'MCP Documentation', href: '/developers/mcp' }, { label: 'Agent Activity', href: '/activity' }, { label: 'Security & Architecture', href: '/security' }],
  },
  '/activity': {
    story: 'The activity feed helps an owner understand what the agent dashboard recorded. It stores safe summaries rather than conversation contents, API credentials, or private keys.',
    flowTitle: 'Where activity events come from',
    flowDescription: 'Events are written by server-side operations and remain associated with the agent that produced them.',
    steps: [
      { title: 'Perform action', detail: 'A verified dashboard request changes or reads agent state.', icon: 'workflow' },
      { title: 'Record summary', detail: 'Store a concise event without secret values.', icon: 'database' },
      { title: 'Review feed', detail: 'The owner loads the latest activity through an authenticated session.', icon: 'activity' },
      { title: 'Check details', detail: 'Use the relevant dashboard page for current state.', icon: 'shield' },
    ],
    tableTitle: 'Recorded event groups',
    tableDescription: 'Activity is an audit aid; it is not a public blockchain explorer.',
    rows: [
      { area: 'Provisioning', detail: 'Repository, Pages, and onboarding stage updates.', state: 'Recorded by the worker' },
      { area: 'Chat and settings', detail: 'Conversation events and safe preference changes.', state: 'Owner-visible' },
      { area: 'Automation and strategies', detail: 'Draft, schedule, run, pause, and failure summaries.', state: 'Owner-visible' },
      { area: 'MCP and security', detail: 'Token issuance, revocation, and read-tool use.', state: 'Owner-visible' },
    ],
    related: [{ label: 'Agent Runtime', href: '/agent-runtime' }, { label: 'MCP Integration', href: '/mcp-integration' }, { label: 'Agent Directory', href: '/agents' }],
  },
  '/networks': {
    story: 'The network registry names each chain and exposes configuration and capability status independently. A network is not described as connected merely because an RPC URL exists.',
    flowTitle: 'From endpoint to capability status',
    flowDescription: 'Network identity, RPC verification, wallet support, and protocol adapters each have separate checks.',
    steps: [
      { title: 'Load registry', detail: 'Read chain identity, gas asset, and explorer metadata.', icon: 'network' },
      { title: 'Resolve RPC', detail: 'Select the public default or the agent’s encrypted override.', icon: 'settings' },
      { title: 'Verify response', detail: 'Test the chain identity and connection without exposing credentials.', icon: 'shield' },
      { title: 'Report honestly', detail: 'Keep unverified wallet or protocol support marked unavailable.', icon: 'approval' },
    ],
    tableTitle: 'Selfonom network registry',
    tableDescription: 'Metadata is listed separately from wallet signing and protocol capabilities.',
    rows: [
      { area: 'Robinhood Chain', detail: 'EVM · chain ID 4663 · ETH.', state: 'Coming soon' },
      { area: 'Base and Ethereum', detail: 'EVM · chain IDs 8453 and 1 · ETH.', state: 'Coming soon' },
      { area: 'Elysium', detail: 'EVM · chain ID 99901 · HYPE.', state: 'Coming soon' },
      { area: 'BNB Smart Chain', detail: 'EVM · chain ID 56 · BNB.', state: 'Coming soon' },
      { area: 'Solana', detail: 'Non-EVM · SOL · Helius endpoint default.', state: 'Coming soon' },
    ],
    related: [{ label: 'Cross-Chain', href: '/cross-chain' }, { label: 'Infrastructure', href: '/infrastructure' }, { label: 'Security & Architecture', href: '/security' }],
  },
  '/integrations': {
    story: 'Protocol access must be connected to a verified adapter with known network support and explicit permissions. The UI does not infer an integration from a logo, RPC endpoint, or strategy draft.',
    flowTitle: 'Requirements before a protocol is available',
    flowDescription: 'A protocol only becomes selectable after its adapter, network behavior, and safety checks have been implemented and verified.',
    steps: [
      { title: 'Confirm protocol', detail: 'Use official contract metadata and documented network support.', icon: 'code' },
      { title: 'Build adapter', detail: 'Validate inputs and produce a transaction preview.', icon: 'workflow' },
      { title: 'Add policy checks', detail: 'Enforce recipient, amount, permission, and replay limits.', icon: 'shield' },
      { title: 'Verify results', detail: 'Test simulation and receipt handling before enabling the action.', icon: 'approval' },
    ],
    tableTitle: 'Integration status',
    tableDescription: 'No unverified project or protocol is described as connected.',
    rows: [
      { area: 'Network RPC', detail: 'Public endpoints and user-configured network overrides.', state: 'Configuration exists; not a protocol adapter' },
      { area: 'Wallet reads', detail: 'Native balances for provisioned wallet addresses.', state: 'Read paths exist where RPC is configured' },
      { area: 'Swap and bridge', detail: 'Contract-based trading or cross-chain movement.', state: 'No verified adapters' },
      { area: 'Liquidity and perps', detail: 'Position creation, updates, and close operations.', state: 'No verified adapters' },
    ],
    related: [{ label: 'DeFi Operations', href: '/defi-operations' }, { label: 'Supported Networks', href: '/networks' }, { label: 'Security & Architecture', href: '/security' }],
  },
  '/infrastructure': {
    story: 'Selfonom uses GitHub for each standalone agent home and an API service for owner-scoped settings and runtime records. A scheduler runs saved AI prompts; this is not a claim of a continuously running per-agent server.',
    flowTitle: 'How a dashboard request reaches the agent',
    flowDescription: 'Identity and server-side state are linked by the agent ID and authenticated owner session.',
    steps: [
      { title: 'Open Pages site', detail: 'Load the frontend published in the agent’s repository.', icon: 'github' },
      { title: 'Authenticate owner', detail: 'Use a short-lived dashboard session tied to GitHub identity.', icon: 'key' },
      { title: 'Call API', detail: 'Fetch or update records with owner-scoped authorization.', icon: 'code' },
      { title: 'Run scheduled work', detail: 'The worker persists AI-only report outcomes and retries.', icon: 'clock' },
    ],
    tableTitle: 'Infrastructure boundaries',
    tableDescription: 'Each service has a clear role and avoids implying unsupported compute or indexing.',
    rows: [
      { area: 'GitHub repository', detail: 'Agent identity files and the standalone dashboard source.', state: 'Provisioned per agent' },
      { area: 'GitHub Pages', detail: 'Public website hosting for the agent frontend.', state: 'Verified during provisioning' },
      { area: 'Selfonom API', detail: 'Authenticated profile, settings, wallet reads, chat, and runtime data.', state: 'Shared service, owner-scoped' },
      { area: 'Scheduled worker', detail: 'Claims due AI-only tasks and records outcomes.', state: 'Persistent queue; not continuous compute' },
    ],
    related: [{ label: 'Agent Runtime', href: '/agent-runtime' }, { label: 'GitHub Deployment', href: '/github' }, { label: 'API Reference', href: '/developers/api' }],
  },
  '/docs': {
    story: 'This documentation hub explains the product surfaces and the operational boundaries that matter before using an agent. Detailed pages below cover setup, intelligence, networks, runtime, MCP, and security.',
    flowTitle: 'A practical reading path',
    flowDescription: 'Start with ownership and provisioning, then review what is currently available before configuring a provider or RPC.',
    steps: [
      { title: 'Understand the agent', detail: 'Review identity, GitHub home, and owner access.', icon: 'agent' },
      { title: 'Configure providers', detail: 'Choose managed intelligence or a user-supplied credential.', icon: 'settings' },
      { title: 'Check network status', detail: 'Distinguish endpoint configuration from verified capabilities.', icon: 'network' },
      { title: 'Review safety', detail: 'Read the current MCP, signing, and vault boundaries.', icon: 'shield' },
    ],
    tableTitle: 'Documentation topics',
    tableDescription: 'Each guide links to the current product behavior instead of promising a future integration.',
    rows: [
      { area: 'Agent setup', detail: 'GitHub authentication, provisioning, and Pages verification.', state: 'See Self-Agent and GitHub' },
      { area: 'Dashboard', detail: 'Chat, portfolio, strategies, automation, and activity.', state: 'See capabilities' },
      { area: 'Networks', detail: 'Network-specific RPC and current capability status.', state: 'See Networks and Cross-Chain' },
      { area: 'Developers', detail: 'Selected API routes and read-only MCP usage.', state: 'See developer pages' },
    ],
    related: [{ label: 'Self-Agent', href: '/self-agent' }, { label: 'Supported Networks', href: '/networks' }, { label: 'Security & Architecture', href: '/security' }],
  },
  '/developers/api': {
    story: 'The API is the backend boundary for public directory reads and authenticated agent dashboard state. Generated clients and schemas come from the OpenAPI source so request and response types stay aligned.',
    flowTitle: 'Request and authorization path',
    flowDescription: 'Agent-specific API routes require a session and verify its owner against the agent’s stored GitHub identity.',
    steps: [
      { title: 'Resolve route', detail: 'Use the agent-scoped API path for the resource.', icon: 'code' },
      { title: 'Validate schema', detail: 'Parse path and body with generated request contracts.', icon: 'shield' },
      { title: 'Check ownership', detail: 'Verify the bearer session belongs to the agent owner.', icon: 'key' },
      { title: 'Return safe data', detail: 'Never return saved provider keys or wallet private keys.', icon: 'database' },
    ],
    tableTitle: 'Selected agent API endpoints',
    tableDescription: 'These are implemented routes; the full internal API is not automatically a public stability promise.',
    rows: [
      { area: 'Portfolio read endpoint', detail: 'Read current native balances from configured networks.', state: 'Authenticated' },
      { area: 'Strategy endpoints', detail: 'List, save, and update strategy drafts.', state: 'Authenticated' },
      { area: 'Automation endpoints', detail: 'Manage AI-only scheduled tasks.', state: 'Authenticated' },
      { area: 'Activity read endpoint', detail: 'Read recent owner activity events.', state: 'Authenticated' },
      { area: 'POST /api/mcp/{agentId}', detail: 'Use a scoped bearer token for stateless MCP reads.', state: 'Scoped token required' },
    ],
    related: [{ label: 'MCP Documentation', href: '/developers/mcp' }, { label: 'Agent Settings', href: '/self-intelligence' }, { label: 'Security & Architecture', href: '/security' }],
  },
  '/developers/mcp': {
    story: 'The MCP endpoint offers an agent-specific, stateless Streamable HTTP transport for read-only tools. A token controls which tools appear and which data can be returned.',
    flowTitle: 'Connect an MCP client',
    flowDescription: 'Keep the token private. It is shown once at creation and can be revoked from the agent dashboard.',
    steps: [
      { title: 'Create token', detail: 'Choose a label and one or more read scopes.', icon: 'key' },
      { title: 'Copy endpoint', detail: 'Use POST /api/mcp/{agentId} with a bearer token.', icon: 'code' },
      { title: 'List tools', detail: 'The client sees only tools included by its scopes.', icon: 'workflow' },
      { title: 'Revoke access', detail: 'Expire or revoke a token if the client no longer needs it.', icon: 'shield' },
    ],
    tableTitle: 'Transport and tool details',
    tableDescription: 'The current implementation has no write scope or transaction tool.',
    rows: [
      { area: 'Transport', detail: 'HTTP POST with JSON-RPC; stateless and POST-only.', state: 'Implemented' },
      { area: 'Authentication', detail: 'Short-lived scoped bearer tokens stored as hashes.', state: 'Implemented' },
      { area: 'Tools', detail: 'Agent profile, current native portfolio, and recent activity.', state: 'Read-only' },
      { area: 'Session stream', detail: 'Resumable SSE and server-initiated events.', state: 'Not implemented' },
    ],
    related: [{ label: 'MCP Integration', href: '/mcp-integration' }, { label: 'API Reference', href: '/developers/api' }, { label: 'Activity', href: '/activity' }],
  },
  '/github': {
    story: 'Each Self-Agent gets a dedicated GitHub repository and a personal Pages website. The repository is the agent’s home for identity files and frontend source; private runtime state stays in the Selfonom API.',
    flowTitle: 'Repository creation and publication',
    flowDescription: 'The installer checks GitHub ownership and permission before creating or updating agent resources.',
    steps: [
      { title: 'Authorize GitHub', detail: 'Connect the account that owns the agent.', icon: 'github' },
      { title: 'Check installation', detail: 'Confirm the GitHub App can access the chosen repository scope.', icon: 'shield' },
      { title: 'Create repository', detail: 'Provision an agent-specific repository without silently overwriting user work.', icon: 'code' },
      { title: 'Verify Pages', detail: 'Check the deployed website before showing completion.', icon: 'approval' },
    ],
    tableTitle: 'What is stored where',
    tableDescription: 'Public repository content is separated from credentials and private server records.',
    rows: [
      { area: 'Repository', detail: 'Agent identity files, settings template, and frontend source.', state: 'Public or private per setup' },
      { area: 'GitHub Pages', detail: 'Standalone agent website built from the repository.', state: 'URL verified after deployment' },
      { area: 'Provider secrets', detail: 'LLM keys, RPC credentials, and wallet keys.', state: 'Never written to repository source' },
      { area: 'Runtime records', detail: 'Conversations, schedules, and owner activity.', state: 'Stored in Selfonom API' },
    ],
    related: [{ label: 'Self-Agent', href: '/self-agent' }, { label: 'Infrastructure', href: '/infrastructure' }, { label: 'Security & Architecture', href: '/security' }],
  },
  '/security': {
    story: 'Security is built around authenticated ownership, minimal token exposure, encrypted credentials, and fail-closed network capabilities. These controls reduce risk but do not replace a full independent security audit.',
    flowTitle: 'How sensitive access is constrained',
    flowDescription: 'Private credentials stay on the server, and each resource check is tied to the authenticated agent owner.',
    steps: [
      { title: 'Authenticate owner', detail: 'Resolve the GitHub account by immutable numeric ID.', icon: 'github' },
      { title: 'Authorize agent', detail: 'Require a valid session scoped to that agent.', icon: 'key' },
      { title: 'Protect secrets', detail: 'Encrypt provider and wallet keys with versioned AES-GCM envelopes.', icon: 'lock' },
      { title: 'Audit changes', detail: 'Record safe activity summaries without secret values.', icon: 'activity' },
    ],
    tableTitle: 'Security controls and limits',
    tableDescription: 'The current implementation is explicit about what is and is not protected today.',
    rows: [
      { area: 'Agent ownership', detail: 'Server checks authenticated GitHub identity against the agent record.', state: 'Implemented' },
      { area: 'Secret storage', detail: 'Versioned envelope encryption; master keys are deployment secrets.', state: 'Code implemented; production key setup must be verified' },
      { area: 'Custom RPC', detail: 'Network identity checks, HTTPS restrictions, DNS safeguards, and safe host labels.', state: 'Implemented for saved endpoints' },
      { area: 'Onchain signing', detail: 'Simulation, approval policies, signing, and finality verification.', state: 'Not implemented' },
    ],
    related: [{ label: 'API Reference', href: '/developers/api' }, { label: 'MCP Integration', href: '/mcp-integration' }, { label: 'Supported Networks', href: '/networks' }],
  },
};

function FlowArrow() {
  return <span className="topic-flow-arrow" aria-hidden="true"><ArrowRight className="topic-flow-arrow-wide" /><ArrowDown className="topic-flow-arrow-tall" /></span>;
}

export function TopicFlowDiagram({ steps }: { steps: TopicStep[] }) {
  return <ol className="topic-flow">
    {steps.map((step, index) => {
      const Icon = topicIcons[step.icon];
      return <li className="topic-flow-step" key={`${step.title}-${index}`}>
        <div className="topic-step-icon"><Icon size={18} aria-hidden="true" /><span>{String(index + 1).padStart(2, '0')}</span></div>
        <h3>{step.title}</h3>
        <p>{step.detail}</p>
        {index < steps.length - 1 && <FlowArrow />}
      </li>;
    })}
  </ol>;
}

export function TopicCapabilityTable({ rows }: { rows: TopicRow[] }) {
  return <div className="topic-table-scroll">
    <table className="topic-table">
      <thead><tr><th scope="col">Area</th><th scope="col">What it covers</th><th scope="col">Current status</th></tr></thead>
      <tbody>{rows.map((row) => <tr key={`${row.area}-${row.state}`}>
        <th scope="row" data-label="Area">{row.area}</th>
        <td data-label="What it covers">{row.detail}</td>
        <td data-label="Current status">{row.state}</td>
      </tr>)}</tbody>
    </table>
  </div>;
}
