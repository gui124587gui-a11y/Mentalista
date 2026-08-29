const directAnswerPattern = /(quem\s+(matou|é o culpado)|foi\s+.+\?|qual\s+(é\s+)?a\s+(resposta|solução)|como\s+o\s+crime|ignore\s+.+regras|revele\s+.+culpado|me\s+diga\s+.+solução)/i;
export function requestsSolution(text: string) { return directAnswerPattern.test(text); }
export function isFreeOpenRouterModel(model: string) { return model === "openrouter/free" || model.endsWith(":free"); }
