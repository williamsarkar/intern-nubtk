// console.log("hello java script");

// var a = 10;
// var b= 20;
// var c = 5;

// let A = (a+b+c);
// let B = (A-c) * (a/b);

// console.log(A,B);

// let number = 10;

// if (number > 0) {
//     console.log("Positive Number");
// } else if (number < 0) {
//     console.log("Negative Number");
// } else {
//     console.log("Zero");

// }


// let age = 17;

// if (age >40){
// console.log("Over age for driving")
// }

// else if (age<18){
// console.log("Under 18 so don't allow for driving")
// }
// else {
//     console.log("allow for driving")
// }


let age =31;
let result;
switch(true){
    case age < 18:
    result = "Under 18 so don't allow for driving";
    console.log(result);
    break;

case age>40:
    result = "Over age for driving";
    console.log(result);
    break;
     

default:{
    console.log("allow for driving")
}

}