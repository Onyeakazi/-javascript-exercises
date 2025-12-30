// Q11
let marks = 85;
if(marks >= 90){
    // console.log("Mark is A:", marks);
}else if(marks >= 80){
    // console.log("Mark is B:", marks);
}else if(marks >= 70){
    // console.log("Mark is C:", marks);
}else if(marks >= 60){
    // console.log("Mark is D:", marks);
}else{
    // console.log("Mark is F:", marks);
}

// Q12
const length = 5;
const width = 10;

const area = length * width;
const perimeter = 2 * (length * width);

// console.log("The Area and perimeter is", area, "and",  perimeter);

// Q13
const year = 2024;
if((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    // console.log("It's a leap year.")
}else {
    // console.log("Not a leap year.");
}

// Q14
const number1 = 47;
if(number1 % 3 === 0 && number1 % 5 === 0){
    // console.log("Divisible by 3 and 5");
}else if(number1 % 3 === 0){
    // console.log("Divisible by only 3.");
}else if(number1 % 5 === 0) {
    // console.log("Divisible by only 5.");
}else {
    // console.log("Not divisible by either 3 or 5.");
}

// Q15
const subject1 = 78;
const subject2 = 85;
const subject3 = 92;

const average = (subject1 + subject2 + subject3) / 3;

// if(average >= 90){
//     console.log("Excellent.");
// }else if(average >= 75) {
//     console.log("Good.");
// }else if(average >= 60) {
//     console.log("Average.");
// }else{
//     console.log("Neeeds Improvement.");
// }