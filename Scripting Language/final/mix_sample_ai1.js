class Parcel {
    #weight = 0;
    static count = 0;
    constructor(sender, weight) {
        if (new.target === Parcel) {
            throw new Error("Parcel is Abstract");
        }
        this.sender = sender;
        this.weight = weight;
        Parcel.count++;
    }
    get weight() {
        return this.#weight;
    }
    set weight(value) {
        if (value <= 0 || typeof value != "number") {
            throw new Error("Weight must be a positive number")
        }
        this.#weight = value;
    }
    static getCount() {
        return Parcel.count;
    }
    cost() {
        throw new Error("Cost() method must be implemented");
    }
    toString() {
        return `${this.sender}: ${this.#weight}kg`
    }
}

class StandardParcel extends Parcel {
    constructor(sender, weight) {
        super(sender, weight);
    }
    cost() {
        return this.weight * 2 + 3;
    }
}

class FragileParcel extends Parcel {
    constructor(sender, weight, insurance) {
        super(sender, weight);
        this.insurance = insurance;
    }
    cost() {
        return this.weight * 3 + this.insurance;
    }
}
class ExpressParcel extends FragileParcel {
    constructor(sender, weight, insurance) {
        super(sender, weight, insurance);
    }
    cost() {
        return super.cost() * 1.5;
    }
    toString() {
        return `${super.toString()} [express]`;
    }
}

const TrackingMixin = {
    track() {
        return `${this.sender}'s parcel is on the way`
    }
}

Object.assign(FragileParcel.prototype, TrackingMixin);

function createCourier(name, balance = 0) {
    let history = [];
    return {
        name,
        deliver: (...parcels) => {
            for (let parcel of parcels) {
                balance+=Math.floor(parcel.cost()/10);
                history.push(`delivered ${parcel.sender}`)
            }
            return balance;
        },
        withdraw: (amount) => {
            if(amount>balance){
                throw new Error(`Not enough money ${name} has ${balance} AZN left`)
            }
            balance-=amount;
            history.push(`withdraw ${amount}`)
            return balance
        },
        getBalance: () => {
            return balance;
        },
        getHistory: () => {
            return [...history];
        } 
    }
}
function selectParcels(parcels, condition){
    let array=[];
    for(let parcel of parcels){
        if(condition(parcel.cost())){
            array.push(parcel)
        }
    }
    return array;
}
let parcel1 = new StandardParcel("Aysel", 5);
let parcel2 = new FragileParcel("Murad", 4, 10);
let parcel3 = new ExpressParcel("Leyla", 2, 6);
let arrayParcel = [parcel1,parcel2,parcel3];
for(let parcel of arrayParcel){
    console.log(`${parcel.toString()} -> cost: ${parcel.cost()} AZN`);
}
let totalParcelCost = arrayParcel.reduce((sum,parcel) => sum + parcel.cost(),0);
console.log(`Total: ${totalParcelCost} AZN`);

let expensive = selectParcels(arrayParcel,(cost) => cost>15);
for(let exp of expensive){
    console.log(`Expensive: ${exp.sender}`);
}
console.log(parcel2.track());


const courier = createCourier("Rashad");
courier.deliver(parcel1);
courier.deliver(parcel2);
courier.deliver(parcel3);
console.log(`Balance after delivery: ${courier.getBalance()}`);
courier.withdraw(3);
console.log(`Balance after withdraw: ${courier.getBalance()}`);
try{
courier.withdraw(10);
} catch(error){
    console.log(`Error: (${error.message})`);
}
console.log(`History: ${courier.getHistory()}`);
try{
 let a2 = new Parcel("novruz",2);
} catch(error){
    console.log(`Error: (${error.message})`);
}
try{
 parcel1.weight=-2;
} catch(error){
    console.log(`Error: (${error.message})`);
}
console.log(`courier.balance: ${courier.balance}`)
console.log(`courier.getBalance(): ${courier.getBalance()}`)
console.log(`Parcels created: ${Parcel.getCount()}`);
console.log(`${parcel3.sender} instanceof FragileParcel: ${parcel3 instanceof FragileParcel}`);