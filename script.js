const boardElement = document.getElementById("board");
const statusText = document.getElementById("status");

let board;
let currentPlayer;
let gameMode;
let gameActive;

let xScore = 0;
let oScore = 0;

const winPatterns=[
[0,1,2],[3,4,5],[6,7,8],
[0,3,6],[1,4,7],[2,5,8],
[0,4,8],[2,4,6]
];

function startGame(mode){

    gameMode = mode;

    document.getElementById("modeSelection").style.display="none";
    document.getElementById("gameArea").style.display="block";

    restartGame();
}

function createBoard(){
    boardElement.innerHTML="";
    board.forEach((_,i)=>{
        const cell=document.createElement("div");
        cell.classList.add("cell");
        cell.addEventListener("click",()=>handleMove(i));
        boardElement.appendChild(cell);
    });
}

function handleMove(index){

    if(board[index]!=="" || !gameActive) return;

    board[index]=currentPlayer;
    updateUI();

    if(checkWinner(currentPlayer)){
        statusText.textContent=currentPlayer+" Wins!";
        updateScore(currentPlayer);
        gameActive=false;
        return;
    }

    if(board.every(c=>c!=="")){
        statusText.textContent="Draw!";
        gameActive=false;
        return;
    }

    // Switch player
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    // AI move
    if(gameMode==="ai" && currentPlayer==="O"){
        setTimeout(aiMove,400);
    }
}

function aiMove(){

    let bestScore=-Infinity;
    let move;

    for(let i=0;i<9;i++){
        if(board[i]===""){
            board[i]="O";
            let score=minimax(board,0,false);
            board[i]="";
            if(score>bestScore){
                bestScore=score;
                move=i;
            }
        }
    }

    board[move]="O";
    updateUI();

    if(checkWinner("O")){
        statusText.textContent="Computer Wins!";
        updateScore("O");
        gameActive=false;
        return;
    }

    currentPlayer="X";
}

function minimax(board,depth,isMax){

    if(checkWinner("O")) return 10-depth;
    if(checkWinner("X")) return depth-10;
    if(board.every(c=>c!=="")) return 0;

    if(isMax){
        let best=-Infinity;
        for(let i=0;i<9;i++){
            if(board[i]===""){
                board[i]="O";
                best=Math.max(best,minimax(board,depth+1,false));
                board[i]="";
            }
        }
        return best;
    }else{
        let best=Infinity;
        for(let i=0;i<9;i++){
            if(board[i]===""){
                board[i]="X";
                best=Math.min(best,minimax(board,depth+1,true));
                board[i]="";
            }
        }
        return best;
    }
}

function checkWinner(player){
    return winPatterns.some(pattern=>
        pattern.every(i=>board[i]===player)
    );
}

function updateUI(){
    document.querySelectorAll(".cell")
        .forEach((cell,i)=>cell.textContent=board[i]);
}

function updateScore(player){
    if(player==="X"){
        xScore++;
        document.getElementById("xScore").textContent=xScore;
    }else{
        oScore++;
        document.getElementById("oScore").textContent=oScore;
    }
}

function restartGame(){
    board=["","","","","","","","",""];
    currentPlayer="X";
    gameActive=true;
    statusText.textContent="Player X Turn";
    createBoard();
}

function goHome(){
    document.getElementById("gameArea").style.display="none";
    document.getElementById("modeSelection").style.display="block";
}
