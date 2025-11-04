function promiseHelloWorld() {
  return new Promise(function (resolve, reject) {
    resolve("Hello World!");
  });
}
