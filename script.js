
let boxes=document.querySelectorAll(".box");
let reset=document.querySelector(".reset-btn");
let newGamebtn=document.querySelector(".new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turnO=true;
let count=0;

const winPatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const resetGame=()=>{
    turnO=true;
    enableBtn();
    count=0;
}
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
      if(turnO){
        box.innerText="O";
        turnO=false;
      }
      else{
        box.innerText="X";
        turnO=true;
      }
     box.disabled=true;
      count++;
     checkWin();
    
    })
  
}
);

const disableBtn=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};
const enableBtn=()=>{
    for(box of boxes){
        box.disabled=false;
        box.innerText="";
        msgContainer.classList.add("hide");
    }
};


const showWinner=(winner)=>{
    msg.innerText= `Congratulation, the winner is ${winner}`;
    msgContainer.classList.remove("hide");

};

const showDraw=()=>{
    msg.innerText=`The game is draw`;
    msgContainer.classList.remove("hide");
}
 
const checkWin= ()=>{
    for(let pattern of winPatterns){
        let pos1=boxes[pattern[0]].innerText;
        let pos2=boxes[pattern[1]].innerText;
        let pos3=boxes[pattern[2]].innerText;
    if(count==9){
        showDraw();
    }

    if(pos1!="" && pos2!="" && pos3!=""){
        if(pos1==pos2 && pos2==pos3){
            console.log("winner is ",pos1);
            showWinner(pos1);
            disableBtn();
        }
    }

    }
}
newGamebtn.addEventListener("click",resetGame);
reset.addEventListener("click",resetGame);
