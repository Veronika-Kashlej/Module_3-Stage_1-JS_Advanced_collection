Function.prototype.pipe = function (...functions) {
  const firstFunction = this;
  return function (x) {
    let result = firstFunction(x);
    for (let func of functions) {
      result = func(result);
    }
    return result;
  };
};
