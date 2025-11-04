function countAnimals(animals, count) {
  const result = [];

  for (let i = 0; i < count.length; i++) {
    const matches = animals.match(new RegExp(count[i], "g")) || [];
    result.push(matches.length);
  }

  return result;
}
