class Person {
  constructor(name) {
    this.name = name;
  }
  greet = (yourName) => `Hello ${yourName}, my name is ${this.name}`;
}
