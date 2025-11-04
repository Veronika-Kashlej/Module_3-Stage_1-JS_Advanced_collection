Object.defineProperty(Person.prototype, "name", {
  get() {
    return this.getName();
  },

  set(value) {
    this.firstName = value.split(" ")[0];
    this.lastName = value.split(" ")[1];
  },
});
