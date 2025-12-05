const prompt = require("prompt-sync")();

//1. დაწერეთ ფუქნცია, სახელად sayHello, რომელიც დაპრინტავს - "Hello, World".,
//1. Write a function called sayHello that prints "Hello, World".,

function sayHello() {
  console.log("Hello, World");
}

sayHello();

//2. დაწერეთ ფუნქცია, სახელად greet, რომელიც პარამეტრა მიიღებს სახელს და დაპრინტავს - "გამარჯობა, [სახელი]"
//2. Write a function called greet that takes a name as a parameter and prints "Hello, [name]"

function greet(name = "Unknown") {
  console.log(`Hello, ${name}`);
}

const userName = prompt("Enter your name: ");

greet(userName);

/*
3. დაწერეთ ფუნქცია, სახელად sum, რომელიც არგუმენტებად მიიღებს ორ რიცხვს და დააბრუნებს 
მათ ჯამს. შედეგი გამოიტანეთ ტერმინალში.,

3. Write a function called sum that takes two numbers as arguments and returns their sum. 
Output the result to the terminal.,
*/

function sum(x, y) {
  if (isNaN(x) || isNaN(y)) {
    return "Wrong Input";
  }
  return x + y;
}

console.log(sum(7, 9));

/*
4. დაწერეთ ფუნქცია, სახელად calculateArea, რომელიც არგუმენტად მიიღებს ოთხკუთხედის 
სიგრესა და სიგანეს და დააბრუნებს მის ფართობს. შედეგი გამოიტანეთ ტერმინალში.,

4. Write a function called calculateArea that takes the length and width of a rectangle as
arguments and returns its area. Output the result to the terminal.,
*/

function calculateArea(length, width) {
  if (isNaN(length) || isNaN(width)) {
    return "Wrong Input";
  }
  return length * width;
}

console.log(calculateArea(4, 8));

/*
5. დაწერეთ ფუნქცია, რომელიც მიიღებს ორ არგუმენტს და დააბრუნებს მათ შორის უდიდესს.
გამოიყენეთ სამივე - Function Declaration, Function Expression, Arrow Function.,

5. Write a function that takes two arguments and returns the largest of them. Use all 
three - Function Declaration, Function Expression, Arrow Function.,
*/

//Function Declaration//

function max(x, y) {
  if (isNaN(x) || isNaN(y)) {
    return "Wrong Input";
  }

  if (x > y) {
    return x;
  }
  return y;
}

console.log(max(35, 79));

//Function Expression//using Math.max() method

const maxNum = function (x, y) {
  if (isNaN(x) || isNaN(y)) {
    return "Wrong Input";
  }

  return Math.max(x, y);
};

console.log(maxNum(93, 57));

//Arrow Function.//

const maxNumber = (x, y) => (x > y ? x : y);

console.log(maxNumber(163, 152));

/*
6. დაწერეთ ფუქნცია, რომელიც პარამეტრად მიიღებს იმ რაოდენობას, რამდენჯერად უნდა გამოკონსოლდეს "Hello, World".

6. Write a function that takes as a parameter the number of times "Hello, World" should be displayed.
*/

let num = Number(prompt("Enter your number: "));

function greetNum(x) {
  if (isNaN(x)) {
    console.log(`Wrong Input: ${x}`);
    return;
  }
  console.log("Hello, World \n".repeat(x));
}

greetNum(num);

const strNum = function (x) {
  if (isNaN(x)) {
    console.log(`Wrong Input: ${x}`);
    return;
  }

  for (let i = 0; i < x; i++) {
    console.log("Hello, World");
  }
};

strNum(num);

const greetWorld = (x) => {
  if (isNaN(x)) {
    console.log(`Wrong Input: ${x}`);
    return;
  }

  let i = 0;
  do {
    console.log("Hello, World");
    i++;
  } while (i < x);
};

greetWorld(num);

/*
7. დაწერეთ ფუქნცია, სახელად celsiusToFahrenheit, რომელიც პარამეტრად მიიღებს ცელსიუსს და გადაიყვანს ფარენჰეიტში. ფორმულა - (Celsius * 9/5) + 32

7. Write a function called celsiusToFahrenheit that takes Celsius as a parameter and converts it to Fahrenheit. Formula - (Celsius * 9/5) + 32
*/

function celsiusToFahrenheit(celsius) {
  if (isNaN(celsius)) {
    return `Wrong Input: ${celsius}`;
  }

  return `Fahrenheit: ${(celsius * 9) / 5 + 32}`;
}

let temp = Number(prompt("Enter the celsius temperature: "));

console.log(celsiusToFahrenheit(temp));

/* 
8. დაწერეთ ფუნქცია სახელად sumDigits, რომელიც არგუმენტად იღებს რიცხვს და აბრუნებს მისი ციფრების ჯამს.,

8. Write a function called sumDigits that takes a number as an argument and returns the sum of its digits.,
*/

function sumDigits(number) {
  if (isNaN(number)) {
    return `Wrong Input: ${number}`;
  }

  let sum = 0;
  while (number > 0) {
    let remainder = number % 10;
    sum += remainder;
    number = Math.floor(number / 10);
  }
  return sum;
}

let number = Number(prompt("Enter your number: "));

console.log(sumDigits(number));

/*
9. დაწერეთ ფუნქცია სახელად countBs, რომელიც იღებს სტრიქონს თავის ერთადერთ არგუმენტად 
და აბრუნებს სტრიქონში დიდი "B" სიმბოლოების რაოდენობას.,

9. Write a function called countBs that takes a string as its only argument
and returns the number of uppercase "B" characters in the string.,
*/

function countBs(string) {
  let count = 0;
  for (let i = 0; i < string.length; i++) {
    if (string[i] === "B") {
      count++;
    }
  }
  return count;
}

let str = prompt("Enter your string: ");

console.log(countBs(str));

/*
10. დაწერეთ ფუნქცია, რომელიც მიიღებს ორ პარამეტრს და დააჯამებს ყველა რიცხვს გარკვეულ შუალედში. 
მაგალითად შეკრიბავს რიცხვებს 5-დან 100-მდე.,

10. Write a function that takes two parameters and sums all numbers in a certain range.
For example, sums the numbers from 5 to 100.
*/

function intervalSum(x, y) {
  if (isNaN(x) || isNaN(y)) {
    return "Wrong Input";
  }
  let sum = 0;
  for (let i = x; i <= y; i++) {
    sum += i;
  }
  return sum;
}

let num1 = Number(prompt("Enter your first number: "));
let num2 = Number(prompt("Enter your second number: "));

console.log(intervalSum(num1, num2));

/*
11.დაწერეთ ფუნქცია, რომელიც პარამეტრად მიიღებს სტრინგს და დააბრუნებს true-ს თუ 
სტრინგი არის პალინდრომი (თავიდან და ბოლოდან იგივენარიად იწერება) და false-ს თუ არაა პალინდრომი.

11. Write a function that takes a string as a parameter and returns true if the string is 
a palindrome (written the same from beginning to end) and false if it is not a palindrome.
*/

// example with algorithm

function isPalindrome(string) {
  let strExample = string.toLowerCase();
  let reversedStr = "";

  for (let i = strExample.length - 1; i >= 0; i--) {
    reversedStr += strExample[i];
  }
  return strExample === reversedStr;
}

console.log(isPalindrome("level"));

// example with split() reverse() join() methods

function palindromeCheck(str) {
  let strExample = str.toLowerCase();
  let reversedStr = strExample.split("").reverse().join("");
  if (strExample === reversedStr) {
    return true;
  }
  return false;
}

console.log(palindromeCheck("Level"));
