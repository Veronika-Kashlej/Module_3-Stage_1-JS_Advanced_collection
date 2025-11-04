function* generator(a, b) {
  while (a <= b) {
    yield generateString(a);
    a++;
  }
}

function* generateString(a) {
  for (let b = 1; b <= 10; b++) {
    yield `${a} x ${b} = ${a * b}`;
  }
}
