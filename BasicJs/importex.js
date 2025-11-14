/*
    Can import variable, function and class using import keyword.
    Syntax:
    ------
    import member_to_import from "path_to_js_file"

    using alias name:
    -------------------
    import Greeting as Greet from "./export.js"

    import all members:
    ---------------------
    import * as exp from "./export.js"

*/

import hello, {num_set, greet} from "./export1.js";

console.log(num_set);
hello();
let g = new Greeting("Karhick");
//console.log(g.greeting);
