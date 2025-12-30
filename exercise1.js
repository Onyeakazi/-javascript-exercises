// Q1
const firstName = "Berry";
const lastName = "Godswill";
const  age = 22;

// console.log("My name is " + firstName + " " + lastName + " and i am " + age + " years old.");

// Q2
const num1 = 15;
const num2 = 8;

const sum = num1 + num2;
const difference = num1 - num2;
const product = num1 * num2;
const quotient = num1 / num2 | 0;

// console.log("Sum ", sum, "",)
// console.log("Difference ", difference,)
// console.log("Product ", product,)
// console.log("Quotient ", quotient,)

// Q3
const temperature = 22;
if(temperature < 20){
    // console.log("It's cold!");
}else{
    // console.log("It's warm!");
}

// Q4
const price = 50;
const discount = 10;
const finalPrice = price - (price * (discount / 100));
// console.log(finalPrice);

// Q5
const number = 7;
function checkNumber(num) {
    if (num > 0){
        console.log("the Number is positive", num);
    }else if(num < 0) {
        console.log("The Number is negative", num);
    }else {
        console.log("The Number is zero", num);
    }
}
// checkNumber(number);





