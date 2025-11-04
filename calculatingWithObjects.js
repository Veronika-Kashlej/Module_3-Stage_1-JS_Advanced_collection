Num.prototype[Symbol.toPrimitive] = function () {
  return this.num;
};
console.log(new Num(5).num + new Num(5).num);
