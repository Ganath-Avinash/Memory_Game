var p1s=0;
var p2s=0;
var i=0;
var cardList = [
    "aoc",
    "aod",
    "aos",
    "aoh",
    "kos",
    "koh",
    "qoh",
    "qos",
    "jos",
    "jok"
]


var cardSet;
var board = [];
var rows = 4;
var columns =5;

var card1Selected;
var card2Selected;

window.onload = function() {
    shuffleCards();
    startGame();
}

function jk(){
    document.getElementById("FF").play();
    document.getElementById("hj").style.display="none";
    document.getElementById("main").style.display="block";
}

function shuffleCards() {
    cardSet = cardList.concat(cardList); //two of each card
    console.log(cardSet);
    //shuffle
    for (let i = 0; i < cardSet.length; i++) {
        let j = Math.floor(Math.random() * cardSet.length); //get random index
        //swap
        let temp = cardSet[i];
        cardSet[i] = cardSet[j];
        cardSet[j] = temp;
    }
    console.log(cardSet);
}

function startGame() {
    //arrange the board 4x5
    for (let r = 0; r < rows; r++) {
        let row = [];
        for (let c = 0; c < columns; c++) {
            let cardImg = cardSet.pop();
            row.push(cardImg); //JS

            // <img id="0-0" class="card" src="water.jpg">
            let card = document.createElement("img");
            card.id = r.toString() + "-" + c.toString();
            card.src = cardImg + ".png";
            card.classList.add("card");
            card.addEventListener("click", selectCard);
            document.getElementById("board").append(card);

        }
        board.push(row);
    }

    console.log(board);
    setTimeout(hideCards, 10);
}

function hideCards() {
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns; c++) {
            let card = document.getElementById(r.toString() + "-" + c.toString());
            card.src = "back.png";
        }
    }
}

function selectCard() {

    if (this.src.includes("back")) {
        if (!card1Selected) {
            card1Selected = this;

            let coords = card1Selected.id.split("-"); //"0-1" -> ["0", "1"]
            let r = parseInt(coords[0]);
            let c = parseInt(coords[1]);

            card1Selected.src = board[r][c] + ".png";
            document.getElementById("rr").play();
        }
        else if (!card2Selected && this != card1Selected) {
            card2Selected = this;

            let coords = card2Selected.id.split("-"); //"0-1" -> ["0", "1"]
            let r = parseInt(coords[0]);
            let c = parseInt(coords[1]);

            card2Selected.src = board[r][c] + ".png";
            document.getElementById("rr").play();
            setTimeout(update, 1000);
        }
    }
    i++;   
}

function update() {
    //if cards aren't the same, flip both back
    if(i%2==0){
        if (card1Selected.src != card2Selected.src) {
            card1Selected.src = "back.png";
            card2Selected.src = "back.png";
        }
        else{
            p2s++;
            document.getElementById("Ps").innerText = p2s;
        }
        card1Selected = null;
        card2Selected = null;
    }
    else{
        if (card1Selected.src != card2Selected.src) {
            card1Selected.src = "back.png";
            card2Selected.src = "back.png";
        }
        else{
            p1s++;
            document.getElementById("ps").innerText = p1s;
        }
        card1Selected = null;
        card2Selected = null;
    }
    if((p1s+p2s)==10){
        if(p1s>p2s){
            document.getElementById("kk").innerHTML="P1 Wins!";
            document.getElementById("pS").style.display="none";
            document.getElementById("PS").style.display="none";
        }
        else if(p2s>p1s){
            document.getElementById("kk").innerHTML="P2 Wins!";
            document.getElementById("pS").style.display="none";
            document.getElementById("PS").style.display="none";
        }
        else{
            document.getElementById("kk").innerHTML="Match Draw!";
            document.getElementById("pS").style.display="none";
            document.getElementById("PS").style.display="none";
        }
        document.getElementById("ff").play();
    }
}