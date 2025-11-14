/**
 * *********** EXPORT AND IMPORT ****************
 * In ES6, can create module, If we want to share module to another file that we need export & import.
 * Module - classes, functions, variables and objects
 * variable syntax:
 *  export let variable_name
 * 
 * function syntax:
 *   export function function_name(){
 *  }
 * 
 * class syntax:
 *  export class class_name{
 *  }  
 * 
 */

export let num_set = [1, 2, 3, 4, 5];

export default function hello(){
    console.log("Hello World!");
}

export class Greeting{
    constructor(name){
        this.Greeting = "Hello "+name;
    }
}