let counter=document.getElementById("count-all")

let seCounter=document.getElementById("previous")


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

function save() {
    count=0;
    counter.textContent=count;
    let con=count+" - "
    seCounter.textContent+=con;
}