function add(a) {
  const inner = function (b) {
    return add(a + b);
  };

  inner.valueOf = function () {
    return a;
  };

  inner.toString = function () {
    return a.toString();
  };

  return inner;
}
