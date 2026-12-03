//Declaring variables using var, let and const
var a=10;
let b=20;
const c=30;
console.log("/***** Variables declared successfully *****/");

//Re-declaring variables using var, let and const
var a=20; //Re-declared successfully using var
//let b=30; //Re-declared is not allowed using let
//const c=40; //Re-declared is not allowed using const
console.log(" ");
console.log( a + "  Variable 'a' is re-declared successfully using var ");
console.log("let 'b' and const 'c' are not allowed to re-declare ");

//Re-assigning variables using var, let and const
a=50;
b=60;
//c=70; //Re-assignment is not allowed using const
console.log(" ");
console.log(a + "  Variable 'a' is re-assigned successfully using var ");
console.log(b + "  let 'b' is re-assigned successfully using let ");
console.log("Const 'c' is not allowed to re-assign ");

console.log(" ");
console.log("***** Variable Scoping *****/");

function varScope() {
    if (true) {
        var x = 10; // 'var' has function scope
        let y = 20; // 'let' has block scope
        const z=30; // 'const' has block scope

        console.log("Inside if block, x =", x);
        console.log("Inside if block, y =", y);
        console.log("Inside if block, z =", z);
    }
        console.log("outside if block, x =", x);
       // console.log("outside if block, y =", y); // ReferenceError: y is not defined
       // console.log("Outside if block, z =", z)  // ReferenceError: z is not defined

}
varScope();

console.log(" ");
console.log("*****  Hoisting  *****/");

function hoisting() {
    console.log(num);
    var num = 20 ;
    console.log(num);

    //console.log(num2);// ReferenceError: Cannot access 'num2' before initialization
    //let num2 = 30;
    //console.log(num2);
}
hoisting();