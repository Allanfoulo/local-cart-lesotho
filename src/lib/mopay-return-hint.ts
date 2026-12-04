export type MoPayReturnHint = "failed" | "cancelled";

export function parseMoPayReturnHint(search: string): MoPayReturnHint | null {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  if (params.get("mopayReturn") !== "1") return null;

  const status = params.get("status");
  return status === "failed" || status === "cancelled" ? status : null;
}

export function shouldShowMoPayReturnHint(
  returnHint: MoPayReturnHint | null,
  serverStatus: string,
  verificationComplete: boolean,
): boolean {
  return verificationComplete && returnHint !== null && serverStatus === "ready";
}
