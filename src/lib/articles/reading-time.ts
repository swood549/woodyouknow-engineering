const WORDS_PER_MINUTE = 225;

/** Estimates reading time from the prose of an MDX body. Code blocks and markup are not counted. */
export function readingMinutes(body: string): number {
  const prose = body
    .replace(/^(`{3,}|~{3,})[\s\S]*?^\1[ \t]*$/gm, " ")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, " ")
    .replace(/<\/?[A-Za-z][^>]*>/g, " ")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1");
  const words = prose.match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu) ?? [];

  return Math.max(1, Math.ceil(words.length / WORDS_PER_MINUTE));
}
