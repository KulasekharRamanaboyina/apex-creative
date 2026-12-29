/** Splits a name into lines for a poster. Short words share a line, so "&" never stands alone. */
export const toLines = (name: string) =>
  name.split(/\s+/).reduce<string[]>((lines, word) => {
    const last = lines.at(-1);
    if (last !== undefined && (last.length < 3 || last.endsWith(' &'))) return [...lines.slice(0, -1), `${last} ${word}`];
    return [...lines, word];
  }, []);

/** The em size that fits `lines` into `width` by `height` em. */
export const fitLines = (lines: string[], width: number, height: number) =>
  Math.min(width / (Math.max(...lines.map((l) => Array.from(l).length)) * 0.74), height / (lines.length * 0.88));
