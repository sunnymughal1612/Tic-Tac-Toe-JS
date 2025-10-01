let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newGame = document.querySelector("#new_game");
let msgCon = document.querySelector(".msg_con");
let msg = document.querySelector("#msg")

let turn0 = true;

const winPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]];

const disabledButtons = ()=>{
    for(let box of boxes){
        box.disabled = true;
    }
}

const enableButtons = ()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}

const resetGame = ()=>{
    turn0 = true;
    enableButtons();
    msgCon.classList.add("hide");
}

const showWinner = (winner)=>{
    msg.innerText = `Congratulations, winner is ${winner}`;
    msgCon.classList.remove("hide");
    disabledButtons();
}

boxes.forEach((box) =>{
    box.addEventListener("click", ()=>{
        if(turn0){
            box.innerText = "0";
            turn0 = false;
            box.disabled = true;
        }else{
            box.innerText = "1";
            turn0 = true;
            box.disabled = true;
        }
        checkWinner();
    });
});

const checkWinner= () =>{
    let isWinner = false;

    for(let pattern of winPattern){
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if(pos1 != "" && pos2 != "" && pos3 != ""){
            if(pos1 === pos2 && pos2 === pos3){
                showWinner(pos1);
                isWinner = true;
                break;
            }
        }
    }

    //  Draw condition check
    if (!isWinner) {
        let allFilled = true;
        boxes.forEach((box) => {
            if (box.innerText === "") {
                allFilled = false;
            }
        });

        if (allFilled) {
            msg.innerText = "GAME IS DRAW!";
            msgCon.classList.remove("hide");
        }
    }
}

newGame.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);
