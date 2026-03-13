let value1 = Number(prompt("enter the value1: ")); 
let value2 = Number(prompt("enter the value2: ")); 

let operator = prompt("Choose: 1 (Add), 2 (Sub), 3 (Multi), 4 (Div)");

function calculator(v1, v2, op) {
    switch(Number(op)) {
        case 1 : 
            console.log("Addition: ", v1 + v2);
            break;
        case 2 : 
            console.log("Subtraction: ", v1 - v2);
            break;
        case 3 : 
            console.log("Multiplication: ", v1 * v2);
            break;
        case 4 : 
            v2 !== 0 ? console.log("Division: ", v1 / v2) : console.log("Zero is not Divisible");
            break;
        default : 
            console.log("Operator not available");
    }
}

calculator(value1, value2, operator); 