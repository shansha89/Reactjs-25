/**
 * Here we are specifying members of the module at the end of file.
 * Also use alias name.
 */
let num_set = [10, 20, 30, 40];

  function hello(){
    console.log("Hello!");
}

class Greeting{
    constructor(name){
        console.log(`Hello ${name}`);
    }
}

export{num_set, hello, Greeting as greet}