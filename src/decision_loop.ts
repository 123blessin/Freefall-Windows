export type AgentBackend = "openai" | "anthropic" | "gemini" | "openrouter" | "ollama";

export interface TurnBudget {
  readonly backend: AgentBackend;
  readonly targetDecisionMs: number;
}

export function defaultTurnBudget(backend: AgentBackend = "ollama"): TurnBudget {
  return { backend, targetDecisionMs: 736 };
}
