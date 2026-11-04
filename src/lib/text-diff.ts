export type DiffType = "same" | "added" | "removed";

export interface DiffSpan {
  text: string;
  type: DiffType;
}

function tokenize(text: string): string[] {
  // A word plus its trailing whitespace. Leading whitespace is ignored.
  return text.match(/\S+\s*/g) ?? [];
}

function comparable(token: string): string {
  return token.trim();
}

/**
 * Word-level LCS diff. Whitespace is carried with each word so the result
 * stays in order. There is no separate line-by-line mode.
 */
export function diffWords(before: string, after: string): DiffSpan[] {
  const a = tokenize(before);
  const b = tokenize(after);
  const m = a.length;
  const n = b.length;

  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0)
  );

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] =
        comparable(a[i - 1]) === comparable(b[j - 1])
          ? dp[i - 1][j - 1] + 1
          : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }

  const raw: DiffSpan[] = [];
  let i = m;
  let j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && comparable(a[i - 1]) === comparable(b[j - 1])) {
      raw.push({ text: a[i - 1], type: "same" });
      i--;
      j--;
    } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
      raw.push({ text: b[j - 1], type: "added" });
      j--;
    } else {
      raw.push({ text: a[i - 1], type: "removed" });
      i--;
    }
  }

  raw.reverse();

  const result: DiffSpan[] = [];
  for (const span of raw) {
    if (!span.text) continue;
    const last = result[result.length - 1];
    if (last && last.type === span.type) last.text += span.text;
    else result.push({ ...span });
  }
  return result;
}
