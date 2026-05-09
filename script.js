let boxes = document.querySelectorAll(".box")
let resetBtn = document.querySelector(".reset")
let msgContainer = document.querySelector(".msg-container")
let mess = document.querySelector(".hide")
let msg =document.querySelector(".msg")
let newbtn = document.querySelector(".btn")
let main = document.querySelector("main")

let turnO = true;

const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];
const resetGame = ()=>{
    turnO= true;
    enableBoxes();
    msgContainer.classList.add("hide")
}


boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO){
            box.innerText ="O";
            box.style.color="red"
            box.style.backgroundColor="blue"
            turnO=false
        }else{
            box.innerText="X"
             box.style.color="blue"
            box.style.backgroundColor="red"
            turnO=true
        }
        box.disabled=true
        checkWinner();
    })
});

const disableBoxes=()=>{
    for (let box of boxes){
        box.disabled=true
        box.style.Color="red"
    }
}

const enableBoxes=()=>{
    for (let box of boxes){
        box.disabled=false
        box.innerText="";
        box.style.backgroundColor="white"
        main.style.opacity="1"
    }
}

const showWinner = (winner) => {
    msg.innerText= `Congratulation , Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    // msgContainer.classList.add="msg-container"
    main.style.opacity="0"
    disableBoxes();

}


const checkWinner=()=>{
    for(pattern of winPattern){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

         if(pos1Val!= ""&& pos2Val != "" && pos3Val != ""){
        if(pos1Val=== pos2Val && pos2Val=== pos3Val){
          
            
            showWinner (pos1Val);
        }
    }
  }
   
}
resetBtn.addEventListener("click",resetGame);
newbtn.addEventListener("click",resetGame);

