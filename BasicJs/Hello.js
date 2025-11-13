//NORMAL FUNCTION
function multiply(a){

    return a * a;
}

console.log("Result :"+multiply(10));

//ANONYMOUS FUNCTION
const X = function(a,b) {
    return a + b;
}
console.log(X(3,4));

//ARROW FUNCTION
let y = () => console.log("Fine");


y();