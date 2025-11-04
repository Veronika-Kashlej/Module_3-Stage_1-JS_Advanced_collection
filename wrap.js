Object.defineProperty(Function.prototype, "wrap", {
  value: function wrap(wrapper) {
    const originalFunc = this;
    return function (...args) {
      return wrapper(originalFunc, ...args);
    };
  },
});
