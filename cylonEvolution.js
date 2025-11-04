function Cylon(model) {
  this.model = model;
  this.attack = () => "Destroy all humans!";
}

function HumanSkin(model) {
  Cylon.call(this, model);
  this.infiltrate = () => "Infiltrate the colonies";
}

HumanSkin.prototype.__proto__ = Cylon.prototype;
