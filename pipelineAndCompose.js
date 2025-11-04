const pipeline = (seed, ...functions) =>
  functions.reduce((result, fn) => fn(result), seed);

const compose =
  (...functions) =>
  (seed) =>
    pipeline.apply(seed, [seed].concat(functions.reverse()));
