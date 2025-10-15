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
    
 } 
return reels; 
}; 

const transpose = (reels)=>{
    const rows = []; 
    for(let i = 0 ; i < ROWS; i ++){
        rows.push([]); 
        for(let j = 0 ; j < COLS; j ++){
            rows[i].push(reels[j][i]); 
        }
    }
    return rows; 
}; 

const getRows = (rows) =>{
    for (const row of rows){
        let rowstring = ""; 
        for(const [i, symbol] of row.entries()){
            rowstring += symbol; 
            if(i != row.length - 1){
                rowstring += " | "; 
            }
        }
        console.log(rowstring); 
    }
}

const getWinnings = (balance, rows, bet, lines) => {
     let winnings = 0; 
    for(let row = 0 ; row < lines ; row ++){
        const symbols = rows[row]; 
        let allsame = true; 

        for(const symbol of symbols){
                if(symbol != symbols[0]){
                    allsame = false; 
                    break; 
                }
        }
       if(allsame){
        winnings = bet * SymbolValues[symbols[0]]; 
        balance = balance + winnings; 
        console.log ("your winnigs are " + winnings +" $ \n" +"Your balance is " + balance + " $."); 
        return balance; 
    }
       else {
        balance = balance - bet; 
       console.log ("your winnigs are " + winnings +" $ \n" +"Your balance is " + balance + " $."); 
       return balance;  
    }
    }
    
}

const game = () => {
let balance = deposit(); 
let play; 
do{
    if(balance <= 0){
        console.log(" You ran out of balance. "); 
        play = false; 
         break; 
    }
    console.log("your balance is " + balance + " $."); 
const NumberOfLines = getNumberOfLines(); 
console.log(NumberOfLines); 

const bet = Bet(balance, NumberOfLines); 
const reel = spin();
const treel = transpose(reel); 
getRows(treel); 
balance = getWinnings( balance, treel,bet, NumberOfLines); 
console.log(balance);
let con = prompt("do you want to play game press y or yes: ");
if(con === "yes" || con === "y" || con === "Y" || con === "Yes"){
    play = true;  
} 
else {
    play = false; 
    break; 
}
} while(play); 
}; 
game(); 
