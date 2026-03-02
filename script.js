const display = document.getElementById("display");
const historyDiv = document.getElementById("history");

function append(v){
    display.value += v;
}

function clearDisplay(){
    display.value="";
}

function calc(){
    try{
        let exp = display.value;
        let result = eval(exp);
        display.value=result;

        let item = document.createElement("div");
        item.textContent = exp + " = " + result;
        historyDiv.prepend(item);

        // LocalStorage saqlash
        let saved = JSON.parse(localStorage.getItem('history')) || [];
        saved.unshift(exp + " = " + result);
        localStorage.setItem('history', JSON.stringify(saved));

    }catch{
        display.value="Error";
    }
}

// Dark/Light toggle
function toggleTheme(){
    document.body.classList.toggle("light");
}

// Load history from localStorage
window.onload = ()=>{
    let saved = JSON.parse(localStorage.getItem('history')) || [];
    saved.forEach(item=>{
        let div = document.createElement("div");
        div.textContent = item;
        historyDiv.appendChild(div);
    });
};