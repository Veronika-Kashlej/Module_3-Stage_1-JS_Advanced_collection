class File {
  #lineCount = 0;
  #charCount = 0;
  constructor(fullName, contents) {
    this._fullName = fullName;
    const dotIndex = fullName.lastIndexOf(".");
    this._filename = fullName.slice(0, dotIndex);
    this._extension = fullName.slice(dotIndex + 1);
    this.contents = contents;
  }

  get fullName() {
    return this._fullName;
  }
  get filename() {
    return this._filename;
  }
  get extension() {
    return this._extension;
  }

  getContents() {
    return this.contents;
  }
  write(str) {
    if (!this.contents) {
      this.contents += str;
    } else {
      this.contents += "\n" + str;
    }
  }
  gets() {
    const lines = this.contents.split("\n");
    const line = lines[this.#lineCount];
    this.#lineCount++;
    return line;
  }
  getc() {
    const chars = this.contents.split("");
    const char = chars[this.#charCount];
    this.#charCount++;
    return char;
  }
}
