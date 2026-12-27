let cardsCreated = 0;

function createLoyaltyCard(owner, startPoints = 0){
    cardsCreated++;
    let points = startPoints;
    let history = [];

    return {
        owner,
        earn: (...amounts) => {
            for (let amount of amounts) {
                points+=Math.floor(amount/10);
                history.push(`earn ${amount}`);
            }
            return points;
        },
        redeem: (amount) => {
            if (amount > points) {
                throw new Error(`Not enough points(<${owner}> has <${points} points>)`)
            }else{
                points-=amount;
                history.push(`redeem ${amount}`);
            }
            return points;
        },
        getPoints: () => points, 
        getHistory: () => [...history] //copied array
    }
}

function applyToAll(cards, callback){
    let newArray=[];
    for(let card of cards){
        newArray.push(callback(card));
    }
    return newArray;
}
const card1 = createLoyaltyCard("Aysel");
const card2 = createLoyaltyCard("Murad", 10);
card1.earn(25, 40, 9); // 2 + 4 + 0 = 6
card2.earn(100); // 10 + 10 = 20
card2.redeem(15); // 5

const lines = applyToAll([card1,card2],(card)=>`${card.owner}: ${card.getPoints()} points`);
lines.forEach((line) =>console.log(line));

try{
    card1.redeem(19000);
}catch (error){
    console.log(`Error: ${error.message}`);
}

console.log(`card1.points: ${card1.points}`);
console.log(`History of ${card2.owner}: `,card2.getHistory());
console.log(`Total cards created: ${cardsCreated}`);
