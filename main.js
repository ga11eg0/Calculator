
//----------------------------------------------------------

//---elements-------------------------------------------
// the screen 
const screen = document.getElementById("ipt");
// the buttons
const btns = document.querySelectorAll(".btn");
// the clear button
const clear = document.getElementById("ac")
// the delete button 
const del = document.getElementById("del")
// the equal button 
const equal = document.getElementById("rst")
//----------------------------------------------------------

//--- functions --------------------------------------------
// check if an operator [x,/,-,+] can be added, returns a boolean value 
function isValid(newValue){

    let except = ["/","x","+","-"]
    let nonValid = ["AC","C","="]    
    let last_val = screen.value[screen.value.length-1]
    // check if last val is operator and if new val is operator
    if (except.includes(last_val) && except.includes(newValue)){
        //console.log(newValue ," is Not valid 1 ", "last val", last_val)
        return false;
    } else if (nonValid.includes(newValue)) {
        //console.log(newValue ," is not valid 2" , "last val", last_val)
        return false;
    } else {
        //console.log(newValue ," is valid 3 " , "last val", last_val)
        return true;
    }
    
}


// insert into screen
function insert_data(text){
    
    if(isValid(text)){
        screen.value += text;
    }
    
}

// remove all in screen
function clear_sc(){
    screen.value = ""
}

// delete screen chars one by one 
function delt(){
    const edited = screen.value.slice(0,-1);
    screen.value = edited;
}



function add(a,b){
    return a+b;
};

function subtract(a,b){
    return a-b;
};

function multiply(a,b){
    return a*b;
};

function divide(a,b){
    return a/b;
};

function operate(a,operator,b){

    switch (operator){
        case "+":
            return add(a,b);
            
        case "-":
            return subtract(a,b);
            
        case "x":
            return multiply(a,b);
            
        case "/":
            return divide(a,b);
            

    }
}

// rounds numbers 
function truncateDecimals(number, digits) {
    let multiplier = Math.pow(10, digits);
    let adjustedNum = number * multiplier;
    let truncatedNum = Math[adjustedNum < 0 ? 'ceil' : 'floor'](adjustedNum);
    return truncatedNum / multiplier;
}




// calculates the operations and display it to screen
function calculate(){

    let result = 0;
    let operations = [];
    // get all operations we need to do 
    for (let char of screen.value){
        if ( char === "/" || char === "x" || char === "+" || char === "-" ){
            operations.push(char)
        }
    }
    // get all the values to evaluate 
    const values = screen.value.split(/[/x+-]+/).map((Elem) => Number(Elem));
    
    console.log(operations);
    console.log(values);
    
    // confirm there are divisions
    if(operations.includes("/")){
    // do all divisions
    for( let i = 0; i < operations.length && values.length > 1;i++){

        if ( operations[i] === "/"){
            // do operation 
            let temp_result = operate(values[i],"/",values[i+1]); 
            // update values, result in index i, then we remove index i-1
            values[i] = temp_result;
            // remove values index i+1
            values.splice(i+1,1);
            // remove operator from operators 
            operations.splice(i,1);
            i = -2;

        }
        console.log(operations);
        console.log(values);
    
    }
    }
    // confirm there are multiplications 
    if(operations.includes("x")){
    // do all multiplications 
    for( let i = 0; i < operations.length && values.length > 1;i++){

        if ( operations[i] === "x"){
            // do operation 
            let temp_result = operate(values[i],"x",values[i+1]); 
            // update values, result in index i, then we remove index i-1
            values[i] = temp_result;
            // remove values index i+1
            values.splice(i+1,1);
            // remove operator from operators 
            operations.splice(i,1);
            i = -2;

        }
        console.log(operations);
        console.log(values);
    }
    }

    //confirm there are add
    if(operations.includes("+")){
    // do all additions 
    for( let i = 0; i < operations.length && values.length > 1;i++){

        if ( operations[i] === "+"){
            // do operation 
            let temp_result = operate(values[i],"+",values[i+1]); 
            // update values, result in index i, then we remove index i-1
            values[i] = temp_result;
            // remove values index i+1
            values.splice(i+1,1);
            // remove operator from operators 
            operations.splice(i,1);
            i = -2;

        }
        console.log(operations);
        console.log(values);
    }
    }

    // confirm there are sub
    if(operations.includes("-")){
    // do all substractions 
    for( let i = 0; i < operations.length && values.length > 1;i++){

        if ( operations[i] === "-"){
            // do operation 
            let temp_result = operate(values[i],"-",values[i+1]); 
            // update values, result in index i, then we remove index i-1
            values[i] = temp_result;
            // remove values index i+1
            values.splice(i+1,1);
            // remove operator from operators 
            operations.splice(i,1);
            i = -2;

        }
        console.log(operations);
        console.log(values);
    }
    }
    // get final result 
    result = values[0];
    // clear the screen 
    clear_sc()
    // display result to screen 
    insert_data(truncateDecimals(result,6));
}
//----------------------------------------------------------

//--- event listeners -------------------------------------
// listeners for buttons 

btns.forEach( (item) => {
    item.addEventListener("click",(event) => {
        const text = event.target.innerText;
        insert_data(text);
    });
})
// listener when text from key board is being entered

screen.addEventListener("keypress",function(e){
    
    if(!isValid(e.key)){
        e.preventDefault()
    }
    if(e.keyCode < 43 || e.keyCode === 44 || e.keyCode > 57){
        e.preventDefault()
    }
    if( e.key === "*"){
        insert_data("x")
    }
})

// listener to clear text 
clear.addEventListener("click", clear_sc)

// listener to delete chars one by one 
del.addEventListener("click",delt)

// event for the equal btn 
equal.addEventListener("click",calculate)

