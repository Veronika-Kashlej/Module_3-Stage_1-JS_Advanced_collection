Object.deepFreeze = function (object) {
  for (const key in object) {
    if (typeof object[key] === "object") {
      this.deepFreeze(object[key]);
    }
  }
  Object.freeze(object);
};
