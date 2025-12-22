let counter=document.getElementById("count-all");

let seCounter=document.getElementById("previous");


count=0;

function increament() {
    count+=1;
    counter.textContent=count;
}


function decreament() {
    if(count>0){
      count-=1;
      counter.textContent=count;
    }
    
}


function reset() {
    count=0;
    counter.textContent=count;
}

function save(){
    let con=count+" - ";
    seCounter.textContent+=con;
    count=0;
    counter.textContent=count;
    
}

let col=document.getElementById("passengers")

const themes=["theme-1","theme-2","theme-3","theme-4"];
let currentTime=0;
function invertColors(){
    col.classList.remove(themes[currentTime]);
    currentTime=(currentTime + 1)% themes.length;
    col.classList.add(themes[currentTime]);
 
}