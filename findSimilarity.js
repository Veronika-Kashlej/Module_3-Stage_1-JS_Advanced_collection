function findSimilarity(str, word) {
  const firstChar = word[0];
  const lastChar = word[word.length - 1];
  const reg = new RegExp(`^${firstChar}.+${lastChar}$`);
  return str
    .split(" ")
    .filter((x) => reg.test(x) && x.length === word.length)
    .join(" ");
}
