//without rest parameter
function add(a,b){
    return a+b;
}

// console.log(add(1,2)); //3
// console.log(add(1,2,3,4,5)); //3

function addition(...input){
    let sum = 0;
    for(let i of input){
        sum += i;
    }

    return sum;
}

console.log(addition(1));
console.log(addition(1,2));
console.log(addition(1,2,3));

