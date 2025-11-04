Array.prototype.reduce = function (process, initial) {
  let acc;
  let startIndex;

  if (initial) {
    acc = initial;
    startIndex = 0;
  } else {
    acc = this[0];
    startIndex = 1;
  }

  this.slice(startIndex).forEach((item, index, arr) => {
    acc = process(acc, item, index, arr);
  });

  return acc;
};
