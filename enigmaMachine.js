class Plugboard {
  constructor(wires) {
    if (!wires) return "";

    const isTooLong = wires.length > 20;
    const isNotEnoughWires = wires.length % 2 !== 0;
    const hasDuplicate = wires.length !== new Set(wires).size;

    if (isTooLong || isNotEnoughWires || hasDuplicate) throw Error();

    this.wires = wires;
  }

  process(wire) {
    const index = this.wires.indexOf(wire);

    // Wire not found in wires
    if (!~index) {
      return wire;
    }

    if (index % 2 === 0) {
      return this.wires[index + 1];
    }

    return this.wires[index - 1];
  }
}
