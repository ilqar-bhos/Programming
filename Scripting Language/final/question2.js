const CURRENT_YEAR = 2026;

class Vehicle {

    #dailyRate;

    static count = 0;

    constructor(brand, year, dailyRate) {
        if (new.target === Vehicle) {
            throw new Error("Cannot create class of Vehicle because it is abstract");
        }
        this.brand = brand;
        this.year = year;
        this.dailyRate = dailyRate;
        Vehicle.count++;
    }

    static getCount() {
        return Vehicle.count;
    }

    get dailyRate() {
        return this.#dailyRate;
    }

    set dailyRate(value) {
        if (typeof value != "number" || value <= 0) {
            throw new Error("dailyRate value should be positive number");
        } else {
            this.#dailyRate = value;
        }
    }

    get age() {
        return CURRENT_YEAR - this.year;
    }

    rentalPrice(days) {
        throw new Error("rentalPrice() must be implemented");
    }

    toString() {
        return `${this.brand} (${this.year}) - ${this.#dailyRate} AZN/day`;
    }
}

class Car extends Vehicle {
    constructor(brand, year, dailyRate, seats) {
        super(brand, year, dailyRate);
        this.seats = seats;
    }
    rentalPrice(days) {
        let price = days * this.dailyRate;
        if (days >= 7) {
            price *= 0.9;
        }
        return price;
    }
}

class Truck extends Vehicle {
    constructor(brand, year, dailyRate, capacityTons) {
        super(brand, year, dailyRate);
        this.capacityTons = capacityTons;
    }
    rentalPrice(days) {
        let price = days * this.dailyRate + 15 * this.capacityTons;
        return price;
    }
}

class ElectricCar extends Car {
    constructor(brand, year, dailyRate, seats) {
        super(brand, year, dailyRate, seats);
    }
    rentalPrice(days) {
        let price = super.rentalPrice(days) * 0.9;
        return price;
    }
    toString() {
        return `${super.toString()} [electric]`;
    }
}

const GPSMixin = {
    trackLocation(){
        return `${this.brand} is being tracked`;
    }
}
Object.assign(Truck.prototype, GPSMixin);

let car1 = new Car("Toyota", 2020, 50, 5);
let truck1 = new Truck("Volvo", 2018, 120, 10);
let electrocar = new ElectricCar("Tesla", 2023, 80, 5);

let company = [car1, truck1, electrocar];
for(let vehicle of company){
    console.log(`${vehicle.toString()} -> ${vehicle.rentalPrice(7)} AZN`);
}
let totalPricefor7days = company.reduce((sum, vehicle) => sum + vehicle.rentalPrice(7),0);
console.log(`Total for 7 days: ${totalPricefor7days} AZN`);
console.log(truck1.trackLocation());

try{
    let car2 = new Vehicle("Tesla",2018,50);
} catch (error){
    console.log(`Error: ${error.message}`);
}

try{
   car1.dailyRate = -23;
}catch(error){
    console.log(`Error: ${error.message}`);
}

console.log(`Vehicles created: ${Vehicle.getCount()}`);
console.log(`Age of ${car1.brand}: ${car1.age}`);
console.log(`${electrocar.brand} instanceof Car: ${electrocar instanceof Car}`);
