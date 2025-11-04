class Block {
  constructor(data) {
    this.width = data[0];
    this.length = data[1];
    this.height = data[2];
  }

  getWidth = () => this.width;
  getLength = () => this.length;
  getHeight = () => this.height;
  getVolume = () => this.width * this.length * this.height;
  getSurfaceArea = () =>
    2 *
    (this.width * this.length +
      this.width * this.height +
      this.height * this.length);
}
