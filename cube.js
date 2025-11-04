class Cube {
  constructor(length) {
    this.length = length;
  }

  set surfaceArea(value) {
    this.length = Math.sqrt(value / 6);
  }
  get surfaceArea() {
    return 6 * this.length ** 2;
  }

  set volume(value) {
    this.length = Math.cbrt(value);
  }
  get volume() {
    return this.length ** 3;
  }
}
