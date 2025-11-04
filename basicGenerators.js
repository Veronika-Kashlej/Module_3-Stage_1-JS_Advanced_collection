function* generator() {
  let counter = 1;
  while (true) {
    let input = yield counter;
    if (input) {
      counter = input;
    } else {
      counter++;
    }
  }
}
