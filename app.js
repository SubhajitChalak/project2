let gameSeq=[];
let userSeq=[];
let btns=["red","green","yellow","purple"];

let started=false;
let level=0;
let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game is start..");
        started=true;
    }
    levelup();
});

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
       btn.classList.remove("flash");
    },250);
}

function levelup(){
    userSeq=[];
    level++;
    h2.innerText=`Lavel ${level}`;
    let randIdx=Math.floor(Math.random()*3);
    let randcolor=btns[randIdx];
    let randbtn=document.querySelector(`.${randcolor}`);
    gameSeq.push(randcolor);
    btnFlash(randbtn);
    console.log(gameSeq);
   
}

function checkans(idx){
      
      if(userSeq[idx]==gameSeq[idx]){
           if(userSeq.length==gameSeq.length){
            setTimeout(levelup(),1000);
           }
      }else{
        h2.innerHTML=`GAME OVER! Your Score is ${level}\n <br> Please try again `;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.background="#faebd7";
        },150);
        reset();
        colorchange();
    }
}

function btnpress(){
    let btn=this;
    btnFlash(btn);
    let usercolor=btn.getAttribute("id");
    userSeq.push(usercolor);
    console.log(userSeq);
    checkans(userSeq.length-1);
}

let allbtns=document.querySelectorAll(".btn");
  for(allbtn of allbtns){
    allbtn.addEventListener("click",btnpress);
}

function reset(){
    started==false;
    gameSeq=[];
    userSeq=[];
    level=0;
}

function colorchange(){
    h2.style.color="red";
}

function Score(level){
    let a=level;
    arr.push(a);
}
