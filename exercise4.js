// Q16
const character = "A";
// if(/[A-Z]/.test(character)){
//     console.log("The letter is an uppercase letter: ", character);
// }else if(/[a-z]/.test(character)) {
//     console.log("The letter is a lowercase letter: ", character);

// }else {
//     console.log("Not upper or lowercase letter:", character);
// }

// Q17
const age1 = 25;
const hasLicense = true;
if(age1 >= 18 && hasLicense === true) {
    // console.log("Can drive.");
}else {
    // console.log("Still under age and can't drive.");
}

// Q18
const totalAmount = 1000;
const isMember = false;

let discountAmount;
if(isMember){
    discountAmount = totalAmount * 20 / 100;
}else{
    discountAmount = totalAmount * 5 / 100;
}

let finalAmount = totalAmount - discountAmount;
// console.log("final amount", discountAmount);

// Q19
const number2 = 15;
for(let i = 1; i <= number2; i++){
    if(i % 3 === 0){
        // console.log(i);
    }
}

// Q20
const hour = 14;
// if(hour >= 5 && hour <= 11){
//     console.log("Good morning.");
// }else if(hour >= 12 && hour <= 17){
//     console.log("Good afternoon.");
// }else if(hour >= 18 && hour <= 21) {
//     console.log("Good evening.");
// }else {
//     console.log("Good night.");
// }
