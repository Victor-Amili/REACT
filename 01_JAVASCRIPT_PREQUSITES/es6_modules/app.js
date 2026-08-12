// import multiply, {add, ksa, subtract, divide} from "./math.js";\
// import * as math from "./math.js"

//Using An Alias
import { add as sum } from "./math.js";
import { User } from "./user.js";
// import { User } from "./User.js";


export {add} from "./math.js";



const user = new User("Merlyn");

console.log(user.greet());

console.log(sum(2, 3));
// console.log(math.multiply(4,5));
// console.log(math.subtract(100,3));
// console.log(math.divide(205,5));
// console.log(math.pi);