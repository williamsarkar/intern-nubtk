let BloodGroup ="B+";
let result;

switch(true){
    case BloodGroup == "A+":
    result= ("possible");
    console.log(result);
    break;
    // 5=="5"
    // 5==="5"
    case BloodGroup == "B+":
    result= ("possible");
    console.log(result);
    break;

    case BloodGroup == "AB+":
    result =("possible");
    console.log(result);
    break;

    case BloodGroup == "O+":
    result =("possible");
    console.log(result);
    break;

    case BloodGroup == "A-":
    result= ("possible");
    console.log(result);
    break;

    case BloodGroup == "AB-":
    result =("possible");
    console.log(result);
    break;

    default:{
        console.log("can't possible");
    }
}