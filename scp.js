//q1
let num = prompt("Enter a positive number:");
num = Number(num);

document.write("Number: " + num + "<br>");
document.write("Round off value: " + Math.round(num) + "<br>");
document.write("Floor value: " + Math.floor(num) + "<br>");
document.write("Ceil value: " + Math.ceil(num));
//q2
let num2 = prompt("Enter a negative number:");
num = Number(num2);

document.write("Number: " + num2 + "<br>");
document.write("Round off value: " + Math.round(num2) + "<br>");
document.write("Floor value: " + Math.floor(num2) + "<br>");
document.write("Ceil value: " + Math.ceil(num2));
//q3
let num3 = prompt("Enter any number:");
num = Number(num3);

document.write("Absolute value: " + Math.abs(num3));
//q4
let dice = Math.floor(Math.random() * 6) + 1;
document.write("Dice value: " + dice);
//q5
let toss = Math.floor(Math.random() * 2) + 1;

if (toss === 1) {
  document.write("Coin value: Heads");
} else {
  document.write("Coin value: Tails");
}
//q6
let randomNum = Math.floor(Math.random() * 100) + 1;
document.write("Random number: " + randomNum);
//q7
let weight = prompt("Enter your weight:");
let parsedWeight = parseFloat(weight);

document.write("Your weight is " + parsedWeight + " kgs");
//q8
let secretNum = Math.floor(Math.random() * 10) + 1;
let userNum = prompt("Guess a number between 1 and 10:");
userNum = Number(userNum);

if (userNum === secretNum) {
  document.write("Congratulations! You guessed the correct number.");
} else {
  document.write("Sorry! The secret number was " + secretNum);
}

//pdf 2 questions

// Q1
let now = new Date();
document.write("Q1: " + now + "<br><br>");


// Q2
let date2 = new Date();
let months = ["January","February","March","April","May","June",
              "July","August","September","October","November","December"];
alert("Q2: " + months[date2.getMonth()]);


// Q3
let days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
let date3 = new Date();
alert("Q3: " + days[date3.getDay()]);


// Q4
let date4 = new Date();
let dayNum = date4.getDay();

if (dayNum === 0 || dayNum === 6) {
  document.write("Q4: It’s Fun day<br><br>");
}


// Q5

let date5 = new Date();
let todayDate = date5.getDate();

if (todayDate < 16) {
  document.write("Q5: First fifteen days of the month<br><br>");
} else {
  document.write("Q5: Last days of the month<br><br>");
}


// Q6
let d6 = new Date();
let minutesSince = d6.getTime() / (1000 * 60);
document.write("Q6: Minutes since Jan 1, 1970: " + minutesSince + "<br><br>");


// Q7
let date7 = new Date();
let hours = date7.getHours();

if (hours < 12) {
  alert("Q7: Its AM");
} else {
  alert("Q7: Its PM");
}


// Q8
let laterDate = new Date(2020, 11, 31);
document.write("Q8: " + laterDate + "<br><br>");


// Q9
let ramadanStart = new Date("June 18, 2015");
let today9 = new Date();

let diffTime = today9.getTime() - ramadanStart.getTime();
let daysPassed = Math.floor(diffTime / (1000 * 60 * 60 * 24));

alert("Q9: " + daysPassed + " days have passed since 1st Ramadan");


// Q10
let referenceDate = new Date();
let start2015 = new Date("January 1, 2015");

let diffSeconds = Math.floor(
  (referenceDate.getTime() - start2015.getTime()) / 1000
);

document.write("Q10: Seconds passed since 2015: " + diffSeconds + "<br><br>");


// Q11
let date11 = new Date();
document.write("Q11: Current time: " + date11 + "<br>");

date11.setHours(date11.getHours() + 1);
document.write("After 1 hour: " + date11 + "<br><br>");


// Q12
let date12 = new Date();
date12.setFullYear(date12.getFullYear() - 100);
alert("Q12: " + date12);


// Q13
let age = prompt("Q13: Enter your age:");
let currentYear = new Date().getFullYear();
let birthYear = currentYear - age;

document.write("Q13: Your birth year is " + birthYear);
