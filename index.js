/* Chapter 01 */
/* 1. Write a script to greet your website visitor using JS alert box.*/
alert("Welcome to my website")
/* 2. Write a script to display following message on your webpage: */
alert("Error! Please enter a valid password.")
/* 3. Write a script to display following message on your webpage: (Hint : Use line break) */
alert("Welcome to JS Land.... \n Happy Coding!")
/*4. Write a script to display following messages in sequence:*/
alert("Welcome to JS Land...")
alert("Happy Coding!")
/* 5. Generate the following message through browser’s developer console:*/
console.log("Hello... . I can run JS through my web browser's console.")
/* 6. Make use of alerts in your new/existing HTML & CSS project. */
/* Chapter 02 */
/* 1. Declare a variable called username.*/
var username;
/* 2. Declare a variable called myName & assign to it a string that represents your Full Name.*/
var myName = "Muhammad Kashif"
/* 3. Write script to 
a) Declare a JS variable, titled message.
b) Assign “Hello World” to variable messagec) Display the message in alert box. */
 var message = "Hello World"
 alert(message)
/* 4. Write a script to save student’s bio data in JS variables and
show the data in alert boxes.  */
var myName= "Muhammad Kashif"
var age = "41 years old"
var course = "Certifed Mobile Application Devlopment"
alert(myName)
alert(age)
alert(course)
/* 5. Write a script to display the following alert using one JS
variable:  */
 const alertSequence = [
    "PIZZA",
    "PIZZ",
    "PIZ",
    "PI",
    "P"
  ];
 for (let i = 0; i < alertSequence.length; i++) {
    alert(alertSequence[i]);
  }
/* Declare a variable called email and assign to it a string that 
represents your Email Address(e.g. example@example.com).
Show the blow mentioned message in an alert box.(Hint: use
string concatenation)
 */
var email = "example@example.com"
alert("My email address is " + email)
 /* 7. Declare a variable called book & give it the value “A 
smarter way to learn JavaScript”. Display the following
message in an alert box:  */
var book = " A smaerter way to learn JavaScript"
alert(" I am trying to learn from the Book " + book)

/* 8. Write a script to display this in browser through JS  */
document.writeln("Yah! I Can write HTML content through JavaScript")
/* 9. Store following string in a variable and show in alert and
browser through JS  */
var message= "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬" 
alert(message)
/* Chapter 03*/
/* 1. Declare a variable called age & assign to it your age. Show
your age in an alert box.  */
var age = 41
alert(" ia am " + age + " yeares old")
/* 2. Declare & initialize a variable to keep track of how many
times a visitor has visited a web page. Show his/her
number of visits on your web page. For example: “You
have visited this site N times”. */
var count = 4
count++
alert(" You have visited this site " + count + " times")
/*3. Declare a variable called birthYear & assign to it your
birth year. Show the following message in your browser:
*/
var birthYear = "1990"
document.writeln("My birth year is " + birthYear )
document.writeln("Datatype of my declared variable is number")
/* 4. A visitor visits an online clothing store
www.xyzClothing.com . Write a script to store in variables
the following information:
a. Visitor’s name
b. Product title
c. Quantity i.e. how many products a visitor wants to
order
Show the following message in your browser: “John
Doe ordered 5 T-shirt(s) on XYZ Clothing store”. */
var visitorName = prompt("Enter the visistor's name")
var productTitle = prompt("Enter the product tilte")
var quantity = prompt("How many products a visitor want to order")
document.writeln (visitorName + " ordered" +   productTitle +"T-shirt(s) on " + quantity + " Clothing store")
/* Chapter 04*/
/* 1. Declare 3 variables in one statement.*/
var a , b , c ;
/* 2. Declare 5 legal & 5 illegal variable names.*/
var a1, $as, as_as, userNameID, IdInStock;
//var 1, a async, a-s-s;
/* 3. Display this in your browser
a) A heading stating “Rules for naming JS variables”
b) Variable names can only contain ______, ______,
______ and ______.
For example $my_1stVariable
c) Variables must begin with a ______, ______ or
_____. For example $name, _name or name
d) Variable names are case _________
e) Variable names should not be JS _________ */
/* Chapter 05*/
/*1. Write a program that take two numbers & add them in a
new variable. Show the result in your browser*/
var a = 5
var b = 3
var c = a + b
console.log("The answer of "+ a + " + " + b + " = "+c)
/*1. Write a program that take two numbers & add them in a
new variable. Show the result in your browser*/
var d = a-b
var e = a*b
var f =a/b
console.log("The answer of "+ a + " - " + b + " = "+d)
console.log("The answer of "+ a + " * " + b + " = "+e)
console.log("The answer of "+ a + " / " + b + " = "+f)
/* 3. Do the following using JS Mathematic Expressions
a. Declare a variable.
b. Show the value of variable in your browser like “Value
after variable declaration is: ??”.
c. Initialize the variable with some number.
d. Show the value of variable in your browser like “Initial
value: 5”.
e. Increment the variable.
f. Show the value of variable in your browser like “Value
after increment is: 6”.
g. Add 7 to the variable.
h. Show the value of variable in your browser like “Value after addition is: 13”.
i. Decrement the variable.
j. Show the value of variable in your browser like “Value
after decrement is: 12”.
k. Show the remainder after dividing the variable’s value
by 3.
l. Output : “The remainder is : 0”.*/

var number;
console.log("value after variable declaration is: " + number)
number = 5
console.log("initial value is: " + number)
number++
console.log(" value after increment is: " + number)
number = number + 7
console.log("value after addtion is: " + number)
number--
console.log("value after decrement is: " + number)
var reminder = number%3
console.log("The reminder is: "+ reminder )
/* MATH EXPRESSIONS | JAVASCRIPT
Page 2 of 9
after addition is: 13”.
i. Decrement the variable.
j. Show the value of variable in your browser like “Value
after decrement is: 12”.
k. Show the remainder after dividing the variable’s value
by 3.
l. Output : “The remainder is : 0”.
4. Cost of one movie ticket is 600 PKR. Write a script to
store
ticket price in a variable & calculate the cost of buying 5
tickets
to a movie. Example output:*/
var ticketPrice = 60
var ticket = 5
var tPrice = ticketPrice * ticket
console.log("Total cost to buy " + ticket + "tickets is "+ tPrice + "PKR" )
/* 5. Write a script to display multiplication table of any
number in your browser. E.g*/
var tableNo = prompt("Enter the table number here")
var count = 1
var ans
var ans = tableNo * count
console.log(tableNo + "x" + count + "=" + ans )
count++
ans = tableNo * count
console.log(tableNo + "x" + count + "=" + ans )
count++
ans = tableNo * count
console.log(tableNo + "x" + count + "=" + ans )
count++
ans = tableNo * count
console.log(tableNo + "x" + count + "=" + ans )
count++
ans = tableNo * count
console.log(tableNo + "x" + count + "=" + ans )
count++
ans = tableNo * count
console.log(tableNo + "x" + count + "=" + ans )
count++
ans = tableNo * count
console.log(tableNo + "x" + count + "=" + ans )
count++
ans = tableNo * count
console.log(tableNo + "x" + count + "=" + ans )
count++
ans = tableNo * count
console.log(tableNo + "x" + count + "=" + ans )
count++
ans = tableNo * count
console.log(tableNo + "x" + count + "=" + ans )
/* 6. The Temperature Converter: It’s hot out! Let’s make a
converter based on the steps here.
a. Store a Celsius temperature into a variable.
b. Convert it to Fahrenheit & output “NNoC is NNoF”.
c. Now store a Fahrenheit temperature into a variable.
d. Convert it to Celsius & output “NNoF is NNoC”.*/
var tempInCelsius = prompt("Enter the temerature in celsius here")
var convertedTemp = (tempInCelsius * (9/5))+32
document.writeln("The converted temperature in fahrenheit is " + convertedTemp+ "<sup> o </sup>C" +"<br>")
var tempInFahrenheit = prompt("Enter the temerature in fahrenheit here")
var convertedTemp = (tempInFahrenheit -32)* (5/9)
document.writeln("The converted temperature in celsius is " + convertedTemp + "<sup> o </sup>F")
/* 7. Write a program to implement checkout process of a
shopping cart system for an e-commerce website. Store
the following in variables a. Price of item 1
b. Price of item 2
c. Ordered quantity of item 1
d. Ordered Quantity of item 2
e. Shipping charges
Compute the total cost & show the receipt in your browser*/
var PriceItem1 = Number(prompt("Etner the price for item1"))
var QuantityItem1 = Number(prompt('Enter the order quantity of item1'))
var PriceItem2 = Number(prompt("Etner the price for item2"))
var QuantityItem2 = Number(prompt('Enter the order quantity of item2'))
var shippingCharges = Number(prompt("Enter the shipping charges"))
document.writeln("<h1> Shopping Cart</h1> <br> <br> <br>")
document.writeln("Price of item1 is " + PriceItem1 + "<br>")
document.writeln("Quantity of item1 is " + QuantityItem1 + "<br>")
document.writeln("Price of item2 is " + PriceItem2 + "<br>")
document.writeln("Quantity of item2 is " + QuantityItem2 + "<br>")
document.writeln("shipping Charges " + shippingCharges + "<br> <br>")
var totalCost = ((PriceItem1* QuantityItem1) + (PriceItem2* QuantityItem2)) + shippingCharges
document.writeln(" Total cost of your order is " + totalCost)
/* 8. Store total marks & marks obtained by a student in 2 
variables. Compute the percentage & show the result in
your browser */
document.writeln("<h1> Marks Sheet</h1> <br> <br> <br>")
var totalMarks = Number(prompt("Enter the total marks"))
var marksObtaineed = Number(prompt("Enter the marks obtained"))
var percentage = (marksObtaineed/totalMarks)*100
document.writeln("Total marks: " + totalMarks + "<br>")
document.writeln("Marks obtained: " + marksObtaineed + "<br>")
document.writeln("Percentage: " + percentage + "<br>")
/* 9. Assume we have 10 US dollars & 25 Saudi Riyals. Write a
script to convert the total currency to Pakistani Rupees.
Perform all calculations in a single expression.
(Exchange rates : 1 US Dollar = 104.80 Pakistani Rupee
and 1 Saudi Riyal = 28 Pakistani Rupee)*/
usd = 10
riyal = 25
pakCurrency = (usd*104.80)+(riyal*28)
document.writeln("<h1> Currency in PKR</h1> <br> <br> <br>")
document.writeln("Total Currency in PKR: " + pakCurrency)
/* 10. Write a program to initialize a variable with some
number and do arithmetic in following sequence:
a. Add 5
b. Multiply by 10
c. Divide the result by 2
Perform all calculations in a single expression */
var num = 6
var ans = ((num*5)+10)/2
/* 11. The Age Calculator: Forgot how old someone is? 
Calculate it!
a. Store the current year in a variable.
b. Store their birth year in a variable.
c. Calculate their 2 possible ages based on the stored
values.*/
var currentYear = Number(prompt("Enter the current year"))
var birthYear = Number(prompt("Enter the birth year"))
var age = currentYear - birthYear
document.writeln("<h1> Age Calculator</h1> <br> <br> <br>")
document.writeln("Current year: " + currentYear + "<br>")
document.writeln("Birth year: " + birthYear + "<br>")
document.writeln("Your age is: " + age + "<br>")
/* 12. The Geometrizer: Calculate properties of a circle. 
a. Store a radius into a variable. 
b. Calculate the circumference based on the radius, and
output “The circumference is NN”. 
(Hint : Circumference of a circle = 2 π r , π = 3.142) 
Calculate the area based on the radius, and output “The
 area is NN”. (Hint : Area of a circle = π r2, π = 3.142)*/
 var radius = Number(prompt("Enter the radius of the circle"))
 const π = 3.142
 var circumference = 2*π*radius
 var area = π*(radius^2)
 document.writeln("<h1> The Geometrizer </h1> <br> <br> <br>")
document.writeln("Radius of the circle: " + radius + "<br>")
document.writeln("The circumference is: " + circumference + "<br>")
document.writeln("The area is: " + area + "<br>")
/* 13. The Lifetime Supply Calculator: Ever wonder how
much a “lifetime supply” of your favorite snack is?
Wonder no more.
a. Store your favorite snack into a variable
b. Store your current age into a variable.
c. Store a maximum age into a variable.
d. Store an estimated amount per day (as a number).
e. Calculate how many would you eat total for the rest of
your life.*/
var fSnack = prompt("Enter the name of your favourite snack")
var cAge = Number(prompt("Enter your current age"))
var maxAge = Number(prompt("Enter your estimated maximum age"))
var Amount = Number(prompt("Enter the amount of snack per day"))
var totalAmount = (maxAge-cAge)*Amount
document.writeln("<h1> The Lifetime Supply Calculator </h1> <br> <br> <br>")
document.writeln("Your favourite snack: " + fSnack + "<br>")
document.writeln("Your current age: " + cAge + "<br>")
document.writeln("your estimated maximum age: " + maxAge + "<br>")
document.writeln("your will need  " + totalAmount + " " + fSnack + " to last you until the ripe old age of "+ maxAge + "<br>")




 









