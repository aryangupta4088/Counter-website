let value=document.querySelector("#value");
const increment=()=>{
    let v=parseInt(value.innerText);
   //we converted the string into the integer using parseInt
    v++;
    value.innerText=v;
    //putting the value again into the UI
}
const decrement=()=>{
    let v=parseInt(value.innerText);
   //we converted the string into the integer using parseInt
    
    v--;
    value.innerText=v;
}