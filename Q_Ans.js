


//Chapter-1 ( Alert )
//=====================
// Answer-1
//alert("Welcome")

//Answer-2
//alert("Error! Enter a Valid Password")

//Answer-3
//alert("JavaScript Alert\n\nWelcome to JS Land....\nHappy Coding!");

//Answer-4
// alert("JavaScript Alert\n\nWelcome to JS Land....\nHappy Coding!");

// alert("JavaScript Alert\n\n\nHappy Coding!\n📄 Prevent this page from creating additional dialogs.");

//Answer-5
// alert("JavaScript Alert\n\nHello.... I can run JS through my web browser's console");

//Answer-6
//  Sir, I have written this program in indexed.html. And here following are its coding as DeviceMotionEvent..

//  <!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <title>Simple Alert Project</title>
//     <style>
//         body {
//             font-family: Arial, sans-serif;
//             text-align: center;
//             margin-top: 50px;
//         }
//         button {
//             padding: 10px 20px;
//             font-size: 16px;
//             cursor: pointer;
//         }
//     </style>
// </head>
// <body>

// <h1>Welcome to My Simple Project</h1>
// <p>Click the button to see a message!</p>

// <button onclick="alert('Hello! Welcome to this project 😊')">Show Alert</button>

// <script>
//     // Alert when page loads
//     alert("JavaScript Alert\n\nWelcome to JS Land....\nHappy Coding! 🚀");
// </script>

// </body>
// </html>

// Answer-7
// ========
// /* <body>
// <!-- {<h1>Welcome to My Simple Project</h1>
// <p>Click the button to see a message!</p>

// <button onclick="alert('Hello! Welcome to this project 😊')">Show Alert</button>


//     // Alert when page loads
//     alert("JavaScript Alert\n\nWelcome to JS Land....\nHappy Coding! ");

// <h1>Page Content</h1>
// <p>Alerts appear before body loads.</p>


// <script src="Q_Ans.js"></script>
// </body>
// </html> */

// ==================================================================================================

//Chapter-2 ( VARIABLES FOR STRINGS )
//==================================
// Answer-1
//var is a keyword used to declare a variable, username is the name of the variable

// var a=5;
// var b=8;
// var sum=a+b;
// document.writeln(sum);

// Answer-2
// var myName = "Muhammad Shajiullah Muhammad Attaullah";

// Answer-3
// var message;

    // b) Assign "Hello World" to variable message
    // message = "Hello World";

    // c) Display the message in an alert box
    // alert(message);

// Answer-4
    // message = "Hello World";

    // var studentName = "Muhammad Shajiullah";
    // var age = 20;
    // var grade = "A+";
    // var school = "ABC High School";

    // alert("Student Name: " + studentName);
    // alert("Age: " + age);
    // alert("Grade: " + grade);
    // alert("School: " + school);

    // Answer-5
    // alert("PIZZA\nPIZZ\nPIZ\nPI\nP");

    // Answer-6
    // var email = "shajee@example.com";

    // Answer-7
    //Declare a variable called book and assign it a value
    // var book = "A smarter way to learn JavaScript";

    // // Display the message in an alert box
    // alert("I am trying to learn from the book: " + book);

    // Answer-8
//    ------------

    // document.writeln("Yeah! I can write HTML content through JavaScript");

    // Answer-9
    //    ---------

    // var design = "▬▬▬▬▬▬▬▬▬▬❖❖❖▬▬▬▬▬▬▬▬▬▬";

    // Show in alert box
    // alert(design);

    // Show in browser
    // document.writeln(design)

    //Chapter-3 ( VARIABLES FOR NUMBERS )
//==================================
// // Answer-1
// var age = 15;   // change this to your age
// alert("My age is " + age);

//    Answer-2
//    --------

// var visits = localStorage.getItem("visitCount");

//     // If no visits yet, start from 1
//     if (visits === null) {
//         visits = 1;
//     } else {
//         visits = Number(visits) + 1;
//     }

//     // Save updated count
//     localStorage.setItem("visitCount", visits);

//     // Show result on web page
//     document.getElementById("visitCount").innerText =
//         "You have visited this site " + visits + " times";

//    Answer-3
//    --------
    // var birthYear = 1975;   // change this to your birth year

    // document.writeln("My birth year is " + birthYear + "<br>");
    // document.writeln("Data type of my declared variable is " + typeof birthYear);

    //    Answer-4
//    --------
    // Store information in variables
    // var visitorName = "John Doe";
    // var productTitle = "T-shirt";
    // var quantity = 5;

    // // Show message in browser
    // document.writeln(
    //     visitorName + " ordered " + quantity + " " + productTitle +
    //     "(s) on XYZ Clothing store"
    // );



 //Chapter-4 ( VARIABLE NAMES: LEGAL & ILLEGAL )
//==================================
//  Answer-1

// 1. Declare 3 variables in one statement
    // var firstName = "John", lastName = "Doe", age = 20;

    // 2. 5 legal variable names
    // var legal1 = "name";
    // var legal2 = "_age";
    // var legal3 = "$salary";
    // var legal4 = "user1";
    // var legal5 = "myVariable";

    // // 2. 5 illegal variable names (just as examples, won't be declared in code)
    // var illegalNames = ["1name", "my-name", "alert", "var", "user name"];

    // // 3. Display rules in browser
    // document.writeln("<h2>Rules for naming JS variables</h2>");
    // document.writeln("Variable names can only contain letters, numbers, $, and _.<br>");
    // document.writeln("For example: $my_1stVariable<br><br>");
    // document.writeln("Variables must begin with a letter, $ or _.<br>");
    // document.writeln("For example: $name, _name or name<br><br>");
    // document.writeln("Variable names are case sensitive.<br>");
    // document.writeln("Variable names should not be JS keywords.<br>");

    // =============================================================================================

//Chapter-5 ( MATH EXPRESSIONS )
//==================================
//  Answer-1
// Take two numbers
    // var num1 = 10; // You can change this
    // var num2 = 20; // You can change this

    // // Add them and store in a new variable
    // var sum = num1 + num2;

    // // Show the result in the browser
    // document.writeln("The sum of " + num1 + " and " + num2 + " is " + sum);

    //  Answer-2

    // Take two numbers
    // var num1 = 20; // You can change this
    // var num2 = 5;  // You can change this

    // // Addition
    // var sum = num1 + num2;
    // document.writeln("The sum of " + num1 + " and " + num2 + " is " + sum + "<br>");

    // // Subtraction
    // var difference = num1 - num2;
    // document.writeln("The difference of " + num1 + " and " + num2 + " is " + difference + "<br>");

    // // Multiplication
    // var product = num1 * num2;
    // document.writeln("The product of " + num1 + " and " + num2 + " is " + product + "<br>");

    // // Division
    // var quotient = num1 / num2;
    // document.writeln("The division of " + num1 + " by " + num2 + " is " + quotient + "<br>");

    // // Modulus
    // var remainder = num1 % num2;
    // document.writeln("The modulus of " + num1 + " and " + num2 + " is " + remainder + "<br>");

    // Answer-3
    // --------
    // a. Declare a variable
    // var num;

    // // b. Show value after declaration
    // document.writeln("Value after variable declaration is: " + num);

    // // c. Initialize the variable
    // num = 5;

    // // d. Show initial value
    // document.writeln("Initial value: " + num);

    // // e. Increment the variable
    // num++;

    // // f. Show value after increment
    // document.writeln("Value after increment is: " + num);

    // // g. Add 7 to the variable
    // num = num + 7;

    // // h. Show value after addition
    // document.writeln("Value after addition is: " + num);

    // // i. Decrement the variable
    // num--;

    // // j. Show value after decrement
    // document.writeln("Value after decrement is: " + num);

    // // k. Show remainder after dividing by 3
    // var remainder = num % 3;

    // // l. Output remainder
    // document.writeln("The remainder is: " + remainder);

    // Answer-4
    // --------
    // Cost of one movie ticket
    // var ticketPrice = 600; // in PKR

    // // Number of tickets
    // var numberOfTickets = 5;

    // // Total cost
    // var totalCost = ticketPrice * numberOfTickets;

    // // Show result in browser
    // document.writeln("The cost of " + numberOfTickets + " tickets to a movie is " + totalCost + " PKR");

    // Answer-5
    // --------
    // Number for multiplication table
//     var number = 4; // you can change this to any number

//     // Display heading
//     document.writeln("Multiplication Table of " + number + "<br>");

//     // Loop to generate table
//     for (var i = 1; i <= 10; i++) {
//     document.writeln(`${number} x ${i} = ${number * i} <br>`);
// }

// Answer-6
// --------
// a. Store a Celsius temperature
    // var celsius = 30;

    // // b. Convert Celsius to Fahrenheit
    // var fahrenheit = (celsius * 9 / 5) + 32;
    // document.writeln(celsius + "°C is " + fahrenheit + "°F <br>");

    // // c. Store a Fahrenheit temperature
    // var fahrenheitTemp = 86;

    // // d. Convert Fahrenheit to Celsius
    // var celsiusTemp = (fahrenheitTemp - 32) * 5 / 9;
    // document.writeln(fahrenheitTemp + "°F is " + celsiusTemp + "°C");

// Answer-7
// --------
    // a. Price of item 1
    var priceItem1 = 650;

    // b. Price of item 2
    var priceItem2 = 100;

    // c. Ordered quantity of item 1
    var quantityItem1 = 3;

    // d. Ordered quantity of item 2
    var quantityItem2 = 7;

    // e. Shipping charges
    var shippingCharges = 100;

    // Calculate total cost
    var totalCost = (priceItem1 * quantityItem1) +
                    (priceItem2 * quantityItem2) +
                    shippingCharges;

    // Display receipt
    // document.writeln("<h2>Shopping Cart Receipt</h2>");
    // document.writeln("Price of item 1 is " + priceItem1 + "<br>");
    // document.writeln("Quantity of item 1 is " + quantityItem1 + "<br><br>");

    // document.writeln("Price of item 2 is " + priceItem2 + "<br>");
    // document.writeln("Quantity of item 2 is " + quantityItem2 + "<br><br>");

    // document.writeln("Shipping Charges " + shippingCharges + "<br><br>");
    // document.writeln("Total cost of your order is " + totalCost);

// Answer-9
// --------
    // Amounts in USD and Saudi Riyals
    // var usDollars = 10;
    // var saudiRiyals = 25;

    // // Conversion rates
    // var usdToPkr = 104.80;
    // var sarToPkr = 28;

    // // Total currency in PKR (single expression)
    // var totalPkr = (usDollars * usdToPkr) + (saudiRiyals * sarToPkr);

    // // Display result
    // document.writeln("Total currency in PKR: " + totalPkr);

// Answer-10
// --------
// Store total marks and obtained marks
    // var totalMarks = 500;
    // var obtainedMarks = 410;

    // // Compute percentage
    // var percentage = (obtainedMarks / totalMarks) * 100;

    // // Show result in browser
    // document.writeln("<h2>Student Result</h2>");
    // document.writeln("Total Marks: " + totalMarks + "<br>");
    // document.writeln("Marks Obtained: " + obtainedMarks + "<br>");
    // document.writeln("Percentage: " + percentage + "%");

// Answer-11
// --------

    // a. Store the current year
    var currentYear = 2025;

    // b. Store the birth year
    var birthYear = 2008;

    // c. Calculate two possible ages
    var age1 = currentYear - birthYear;
    var age2 = age1 - 1;

    // Output result
    document.writeln("They are either " + age2 + " or " + age1 + " years old");

// Answer-12
// --------

    // a. Store radius
    // var radius = 7;

    // // π value
    // var pi = 3.142;

    // // Calculate circumference
    // var circumference = 2 * pi * radius;
    // document.writeln("The circumference is " + circumference + "<br>");

    // // Calculate area
    // var area = pi * radius * radius;
    // document.writeln("The area is " + area);

// Answer-13
// --------

// a. Favorite snack
// var favoriteSnack = "Chocolate Chip Cookies";

// b. Current age
// var currentAge = 16;

// // c. Maximum age
// var maxAge = 70;

// // d. Estimated amount per day
// var amountPerDay = 3;

// e. Calculate total needed
// var totalNeeded = (maxAge - currentAge) * 365 * amountPerDay;

// Output result
// document.writeln("You will need " + totalNeeded + " " + favoriteSnack + " to last you until the ripe old age of " + maxAge);



//Chapter-9 ( MATH EXPRESSIONS )
//==================================
//  Answer-1

var a = Number(prompt("Enter a number:"));

    document.writeln("Result:<br>");
    document.writeln("The value of a is: " + a + "<br>");
    document.writeln("...............................<br>");

    // Pre-increment
    document.writeln("The value of ++a is: " + (++a) + "<br>");
    document.writeln("Now the value of a is: " + a + "<br><br>");

    // Post-increment
    document.writeln("The value of a++ is: " + (a++) + "<br>");
    document.writeln("Now the value of a is: " + a + "<br><br>");

    // Pre-decrement
    document.writeln("The value of --a is: " + (--a) + "<br>");
    document.writeln("Now the value of a is: " + a + "<br><br>");

    // Post-decrement
    document.writeln("The value of a-- is: " + (a--) + "<br>");
    document.writeln("Now the value of a is: " + a + "<br>");

    //  Answer-2
    
    // var a = 2, b = 1;

    // document.writeln("<h2>Step by Step Calculation</h2>");
    // document.writeln("Initial values: a = " + a + ", b = " + b + "<br><br>");

    // // Step 1: --a
    // var step1 = --a; // pre-decrement: a = 1
    // document.writeln("After --a: a = " + a + ", value = " + step1 + "<br>");

    // // Step 2: --a - --b
    // var step2 = step1 - (--b); 
    // // --b: b = 0, so step2 = 1 - 0 = 1
    // document.writeln("After --a - --b: a = " + a + ", b = " + b + ", value = " + step2 + "<br>");

    // // Step 3: --a - --b + ++b
    // var step3 = step2 + (++b); 
    // // ++b: b = 1, so step3 = 1 + 1 = 2
    // document.writeln("After --a - --b + ++b: a = " + a + ", b = " + b + ", value = " + step3 + "<br>");

    // // Step 4: --a - --b + ++b + b--
    // var result = step3 + (b--); 
    // // b--: value = 1 (used first), then b = 0
    // // result = 2 + 1 = 3
    // document.writeln("After --a - --b + ++b + b--: a = " + a + ", b = " + b + ", result = " + result + "<br><br>");

    // // Final Values
    // document.writeln("<b>Final Values:</b> a = " + a + ", b = " + b + ", result = " + result);

    // Answer-3
    // --------
    // Take name input from user
    var userName = prompt("Enter your name:");

    // Greet the user
    document.writeln("Hello, " + userName + "! Welcome to our website.");

// Answer-4-5
// --------

    // Take number input from user
    // var number = prompt("Enter a number to display its multiplication table:");

    // // If user does not enter anything, default to 5
    // if (number === "" || number === null) {
    //     number = 5;
    // }

    // number = Number(number); // Convert to number

    // // Display heading
    // document.writeln("<h2>Multiplication Table of " + number + "</h2>");

    // // Generate multiplication table
    // for (var i = 1; i <= 10; i++) {
    //     document.writeln(number + " x " + i + " = " + (number * i) + "<br>");


// Answer-6
// --------
// a) Take three subjects name from user
    // var subject1 = prompt("Enter name of first subject:");
    // var subject2 = prompt("Enter name of second subject:");
    // var subject3 = prompt("Enter name of third subject:");

    // // b) Total marks for each subject
    // var totalMarks = 100;

    // // c) Take obtained marks from user
    // var marks1 = Number(prompt("Enter obtained marks for " + subject1 + ":"));
    // var marks2 = Number(prompt("Enter obtained marks for " + subject2 + ":"));
    // var marks3 = Number(prompt("Enter obtained marks for " + subject3 + ":"));

    // // e) Calculate total obtained marks and percentage
    // var obtainedTotal = marks1 + marks2 + marks3;
    // var percentage = (obtainedTotal / (totalMarks * 3)) * 100;

    // // Display result in a table
    // document.writeln("<h2>Marks Sheet</h2>");
    // document.writeln("<table border='1' cellpadding='5' cellspacing='0'>");
    // document.writeln("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th></tr>");
    // document.writeln("<tr><td>" + subject1 + "</td><td>" + totalMarks + "</td><td>" + marks1 + "</td></tr>");
    // document.writeln("<tr><td>" + subject2 + "</td><td>" + totalMarks + "</td><td>" + marks2 + "</td></tr>");
    // document.writeln("<tr><td>" + subject3 + "</td><td>" + totalMarks + "</td><td>" + marks3 + "</td></tr>");
    // document.writeln("<tr><th>Total</th><th>" + (totalMarks*3) + "</th><th>" + obtainedTotal + "</th></tr>");
    // document.writeln("<tr><th colspan='2'>Percentage</th><th>" + percentage.toFixed(2) + "%</th></tr>");
    // document.writeln("</table>");
    // }