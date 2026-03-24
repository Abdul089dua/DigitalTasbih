const numEl = document.querySelector("#num");
const btnEl = document.querySelector("#btn");
const subEl = document.querySelector("#sub");
const rstEl = document.querySelector("#rst");

let count = 0;

function update(){
    count++;
    numEl.innerText = count;
}

function sub(){
    if(count===0){
        numEl.innerText = count;
    }
    else{
        numEl.innerText = count = count -1;
    }
}

function rest(){
    numEl.innerText = count = 0;
}

btnEl.addEventListener("click",update);
subEl.addEventListener("click",sub);
rstEl.addEventListener("click",rest);