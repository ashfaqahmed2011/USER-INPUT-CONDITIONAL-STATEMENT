//1)
// let city = prompt("enter your city name").toLowerCase();
// if (city === "karachi".toLowerCase()) {
//     document.write("Welcome to city of lights")
// };

//2)
// let gender = prompt("enter your gender").toLowerCase();
// if (gender === "male".toLowerCase()) {
//     document.write("Good Morning Sir.")
// }
// else if(gender === "female".toLowerCase()) {
//    document.write(" Good Morning Maam.")
// }
// else{
//     document.write(" Invalid.")
// }

//3)
// let signal = prompt("enter color of road traffic signal").toLowerCase();
// if (signal === "red".toLowerCase()) {
//     document.write("Must Stop")
// }
// else if(signal === "yellow".toLowerCase()) {
//    document.write("Ready To Move")
// }
// else if(signal === "green".toLowerCase()) {
//    document.write("Move Now")
// }
// else{
//     document.write(" Invalid.")
// }

//4)
// let fuel = +prompt("enter your remaining fuel");
// if (fuel < 0.25) {
//     document.write(" Please refill the fuel in your car ")
// }

//5)
// let a = 4;
// if (++a === 5){
// alert("given condition for variable a is true");  //alert show hoga
// }
// let b = 82;
// if (b++ === 83){
// alert("given condition for variable b is true"); //alert show nahi hoga
// }
// let c = 12;
// if (c++ === 13){
// alert("condition 1 is true"); //alert show nahi hoga
// }
// if (c === 13){
// alert("condition 2 is true"); //alert show  hoga
// }
// if (++c < 14){
// alert("condition 3 is true"); //alert show nahi hoga
// }
// if(c === 14){
// alert("condition 4 is true"); //alert show  hoga
// }
// let materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost){
// alert("The cost equals"); //alert show  hoga
// }
// if (true){
// alert("True"); //alert show hoga
// }
// if (false){
// alert("False"); //alert show nahi hoga
// }
// if("car" < "cat"){
// alert("car is smaller than cat"); //alert show hoga
// }

//6)
// document.write("<b> Marks Sheet </b> <br> <br> <br>")

// let totalMarks = +prompt("enter your total marks");
// document.write(`Total Marks:${totalMarks} <br>`)

// let obtainedMarks = +prompt("enter your obtained marks");
// document.write(`Obtained Marks:${obtainedMarks} <br>`)

// let percentage = obtainedMarks * 100 / totalMarks;
// document.write(`Percentage:${percentage}% <br>`)

// if (percentage >= 80) {
//     document.write("Grade : A-one <br>")
//     document.write("Remarks : Excellent <br>")
// }
// else if(percentage >= 70) {
//     document.write("Grade : A <br>")
//     document.write("Remarks : Good <br>")
// }
// else if(percentage >= 60) {
//     document.write("Grade : B <br>")
//     document.write("Remarks : You need to improve <br>")
// }
// else{
//     document.write("Grade : Fail <br>")
//     document.write("Remarks : Soory <br>")
// }

//7)
// let secretNumber = Math.floor(Math.random() * 10 ) + 1;
// let guess = +prompt("guess a number ranging from 1 to 10");
// if (guess === secretNumber) {
//     document.write("Bingo! Correct answer")
// }
// else if (guess + 1 === secretNumber) {
//     document.write("Close enough to the correct answer")
// }
// else{
//      document.write("Wrong answer")
// }

//8)
// let number = +prompt("enter your number");
// if (number % 3 === 0) {
//     document.write("Number is divisible by 3")
// }
// else{
//     document.write("Number not is divisible by 3")
// }

//9)
// let checkNumber = +prompt("enter your number");
// if (checkNumber % 2 === 0) {
//     document.write("even")
// }
// else{
//     document.write("odd")
// }

//10)
// let temperature = +prompt("enter your temperature");
// if (temperature > 40) {
//     document.write("It is too hot outside.")
// }
// else if(temperature > 30) {
//     document.write("The Weather today is Normal.")
// }
// else if(temperature > 20) {
//     document.write("Today Weather is cool.")
// }
// else if(temperature > 10) {
//     document.write("OMG! Today weather is so Cool.")
// }
// else{
//     document.write("invalid")
// }

//11)
// let firstNumber = +prompt("enter your first number");
// let secondNumber = +prompt("enter your second number");
// let operations = prompt("enter your operations (+,-,*,/,%");

// if (operations === "+") {
//     document.write(firstNumber + secondNumber)
// }
// else if (operations === "-") {
//     document.write(firstNumber - secondNumber)
// }
// else if (operations === "*") {
//     document.write(firstNumber * secondNumber)
// }
// else if (operations === "/") {
//     document.write(firstNumber / secondNumber)
// }
// else if (operations === "%") {
//     document.write(firstNumber % secondNumber)
// }
// else{
//     document.write("invalid")
// }