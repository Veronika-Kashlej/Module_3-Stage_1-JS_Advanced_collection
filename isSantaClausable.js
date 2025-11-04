function isSantaClausable(obj) {
  const SANTA_METHODS = [
    ["sayHoHoHo", "say_ho_ho_ho"],
    ["distributeGifts", "distribute_gifts"],
    ["goDownTheChimney", "go_down_the_chimney"],
  ];

  for (let i = 0; i < SANTA_METHODS.length; i++) {
    const [camelCaseMethod, snakeCaseMethod] = SANTA_METHODS[i];
    const method = obj[camelCaseMethod] || obj[snakeCaseMethod];

    if (typeof method !== "function") {
      return false;
    }
  }
  return true;
}
