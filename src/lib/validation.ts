import type { CaseSecret } from "./types";
export type Accusation = { culpritId: string; methodId: string; motiveId: string };
export function validateAccusation(input: Accusation, secret: Pick<CaseSecret,"culpritId"|"methodId"|"motiveId">) {
  const fields = { culprit: input.culpritId === secret.culpritId, method: input.methodId === secret.methodId, motive: input.motiveId === secret.motiveId };
  return { fields, solved: fields.culprit && fields.method && fields.motive };
}
