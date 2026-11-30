export function runEzoic(fn: () => void) {
  if (typeof window === "undefined") return;
  const ezoic = (window.ezstandalone = window.ezstandalone || {});
  ezoic.cmd = ezoic.cmd || [];
  ezoic.cmd.push(fn);
}
