const CURRENT_YEAR = 2026;

class Room{
    #price=0;
    static count = 0;
    constructor(number, builtYear, price){
        if(new.target === Room){
            throw new Error("Room is abstract class");
        }
        this.number = number;
        this.builtYear = builtYear;
        this.price = price;
        Room.count++;
    }
    get price(){
        return this.#price;
    }
    set price(value){
        if(value<=0||typeof value != "number"){
            throw new Error("Price must be a positive number");
        }
        this.#price=value;
    }
    static getCount(){
        return Room.count;
    }
    total(nights){
        throw new Error("total() must be implemented");
    }
    toString(){
        return `Room ${this.number} (${this.builtYear}) - ${this.price} AZN/night`;
    }
}

class StandardRoom extends Room{
    constructor(number,builtYear, price){
        super(number, builtYear, price);
    }
    total(nights) {
        let price = nights*this.price;
        if (nights>=5) {
            price*=0.9;
        }
        return price;
    }
}

class DeluxeRoom extends Room{
    constructor(number,builtYear, price, breakfast){
        super(number, builtYear, price);
        this.breakfast=breakfast;
    }
    total(nights) {
        let price = nights*(this.breakfast+this.price);
        return price;
    }

}

class SuiteRoom extends DeluxeRoom{
    constructor(number,builtYear, price){
        super(number, builtYear, price);
    }
    total(nights) {
        return super.total(nights) * 1.2;
    }
    toString(){
        return `${super.toString()} [suite]`;
    }
}

const CleaningMixin = {
    clean(){
        return `Room ${this.number} has been cleaned`
    }
}
Object.assign(DeluxeRoom.prototype, CleaningMixin);

let guestsCreated = 0;
function createGuest(name, moneya = 0){
    let money = moneya;
    let history = [];

    return {
        name,
        topUp: (...amounts) => {
            let price=0;
            for(let amount of amounts){
                price+=amount;
            }
            money += price;
            return money;
        },
        book: (room, nights) => {
            if(room.total(nights)<money){
                throw new Error(`Not enough money (${name} has ${money} AZN)`);
            }
            money-=room.total(nights);
            history.push(`room ${room.number}`);
            return  money;
        },
        getMoney: () => money,
        getHistory: () => [...history]
    }
}

let room1 = new StandardRoom(101, 2016, 40)
let room2 = new DeluxeRoom(202, 2020, 70, 10)
let room3 = new SuiteRoom(303, 2023, 100, 20)
let roomArray = [room1,room2,room3];
for(let room of roomArray){
    console.log(room.number, room.total(5));
}
console.log(`Total ${roomArray.reduce((sum,room) => sum + room.total(5),0)}`);





const guest1 = createGuest("Nigar", 100);
const guest2 = createGuest("Tural");