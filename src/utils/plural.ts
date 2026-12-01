/** plural(1,'listing') -> '1 listing', plural(3,'listing') -> '3 listings'. */
export const plural = (n: number, word: string) =>
  `${n} ${word}${n === 1 ? '' : 's'}`;
