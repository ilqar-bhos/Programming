class Vehicle {
  constructor(brand) {
    if (new.target === Vehicle) {
      throw new Error("Vehicle is abstract");
    }
    this.brand = brand;
  }

  wheels() {
    throw new Error("wheels() not implemented");
  }

  describe() {
    return `${this.brand}: ${this.wheels()} wheels`;
  }
}

class Car extends Vehicle {
  constructor(brand) {
    super(brand);
  }

  wheels() {
    return 4;
  }
}

class Bike extends Vehicle {
  constructor(brand) {
    super(brand);
  }

  wheels() {
    return 2;
  }
}

class ElectricCar extends Car {
  constructor(brand) {
    super(brand);
  }

  describe() {
    return `${super.describe()}, electric`;
  }
}

const canCharge = {
  charge() {
    return `${this.brand} is charging`;
  },
};

Object.assign(ElectricCar.prototype, canCharge);

const tesla = new ElectricCar("Tesla");
const vehicles = [new Car("Toyota"), new Bike("Apar"), tesla];

for (const v of vehicles) {
  console.log(v.describe());
}

console.log(tesla.charge());