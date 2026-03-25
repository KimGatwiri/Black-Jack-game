let player={
    name:"Gatwiri",
    chips:"$ 250"
}
let cardsArr=[]
let sum=0
let hasBlackJack=false
let isAlive=false
let message=""
let messageEl=document.getElementById("message-el")
let sumEl=document.getElementById("sum-el")
let cards=document.querySelector(".cards")
let playerDetails=document.getElementById("player-el")
playerDetails.textContent=player.name+":"+player.chips

function getRandomCard(){

    let number=Math.floor(Math.random()*10)+1
    if (number===1){
        return 11
    }
    else if(number>10){
        return 10
    }else {
    
    return number
    }
}
function renderGame(){
    cards.textContent="cards: "
    for(let i=0;i<cardsArr.length;i++){
        cards.textContent+=cardsArr[i]+" "
    }
if(sum<= 20){
message="Do you want to draw a new card?😊"

}
else if(sum==21){
message="😁yaay you have got a black jack!"
    hasBlackJack=true
}
else{
    message="you are out of the game😭"
    isAlive=false
}

messageEl.textContent=message
sumEl.textContent="sum: "+sum

}

function startGame(){
    isAlive=true
    let firstNumber=getRandomCard()
    let secondNumber=getRandomCard()
    cardsArr=[firstNumber,secondNumber]
    sum= firstNumber+secondNumber
    renderGame()
}

function newCard(){
    if(isAlive===true && hasBlackJack===false){

    
    let newCard=getRandomCard()
    cardsArr.push(newCard)
    sum+=newCard
    renderGame()
}else{
    startGame()
}
     
}