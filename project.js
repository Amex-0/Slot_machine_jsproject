const prompt = require("prompt-sync")() ; 

const COLS = 3 ; 
const ROWS = 3; 

const SymbolCount = {
    "A": 2, 
    "B": 4, 
    "C": 6, 
    "D": 8 
}; 

const SymbolValues = {
    "A": 5, 
    "B": 4, 
    "C": 3, 
    "D": 2
}; 

const deposit = () => {
    while(true){
const depositAmount = prompt("Enter a deposit amount: "); 
const numberDepositAmount =  parseFloat(depositAmount); 
if(isNaN(numberDepositAmount) || numberDepositAmount <= 0){
    console.log("invalid input"); 
}
else{
    return numberDepositAmount; 
}
}
}; 

const getNumberOfLines = () => {
     while(true){
const lines = prompt("Enter the number of line from 1 - 3: "); 
const NumberOfLines =  parseFloat(lines); 
if(isNaN(NumberOfLines) || NumberOfLines <= 0 || NumberOfLines > 3){
    console.log("failed"); 
}
else{
   return NumberOfLines; 
}
}
}; 

const Bet = (balance, NumberOfLines) => {
     while(true){
const betAmount = prompt("Enter a bet amount: "); 
const NumberOfBet =  parseFloat(betAmount); 
if(isNaN(NumberOfBet) || NumberOfBet <= 0 || NumberOfBet > balance / NumberOfLines){
    console.log("invalid bet"); 
}
else{
    return betAmount; 
}
}
}

const spin = () => {
const symbols = []; 
for(const [symbol,count] of Object.entries(SymbolCount)){
    for(let i = 0 ; i < count ; i ++){
        symbols.push(symbol); 
    }
}; 

 const reels = []; 
 for(let i = 0 ; i < COLS; i ++){
    reels.push(
        []
    ); 
    const reelsSymbols = [...symbols]; 
    for(let j = 0 ; j < ROWS; j ++){
        const randomIndex = Math.floor(Math.random() * reelsSymbols.length);
        const selectedSymbol = reelsSymbols[randomIndex]; 
        reels[i].push(selectedSymbol); 
        reelsSymbols.splice(randomIndex, 1); 
        
    }
    reels[i].push('\n'); 
 } 
 for(let i = 0 ; i <= COLS ; i ++){
    for(let j = 0 ; j <= ROWS ; j ++){
        if(reels[i][j] === '\n' ){
            reels[i].pop('\n'); 
        }
    }
 }
return reels; 
}; 


const reel = spin();
console.log(reel); 

// let balance = deposit();
// console.log(balance);  

// const NumberOfLines = getNumberOfLines(); 
// console.log(NumberOfLines); 

// const bet = Bet(balance, NumberOfLines); 
