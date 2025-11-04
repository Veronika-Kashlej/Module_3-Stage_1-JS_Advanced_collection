function* fibonacci() {
  let count1 = 0;
  let count2 = 1;
  yield 0;
  yield 1;
  while (true) {
    yield count1 + count2;
    let temp = count1;
    count1 = count2;
    count2 = temp + count2;
  }
}
