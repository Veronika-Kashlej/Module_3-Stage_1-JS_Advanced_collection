var regex = /\d{3}(?=\d)/g;
function addCommas(money, reg) {
  const digits = money.slice(1).split("").reverse().join("");
  const withCommas = digits
    .replace(reg, (x) => x + ",")
    .split("")
    .reverse()
    .join("");
  return "$" + withCommas;
}
