name = "The Window";

let alpha = {
  name: "My Alpha",
  getNameFunc() {
    return () => this.name;
  },
};
