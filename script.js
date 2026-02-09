let count=0;

let text=document.getElementById("count-all");
let save=document.querySelector("#previous");

function increament(){
    count++;
    text.textContent=count;
}


function decreament(){
    if (count<=0) {
        return count=0;                                  
    }
    count--;
    
    text.textContent=count;
}

function reset(){
    count=0;
    text.textContent=count;
}

function saveButton(){
   save.textContent+=count+"-"; 
} 


let light=document.querySelector(".emoji");

light.addEventListener("click", ()=>{
    document.body.classList.toggle("dark");
    
    if (light.textContent==="🌙") {

        light.textContent="🌞";
    }else{
        light.textContent="🌙";
    }

});