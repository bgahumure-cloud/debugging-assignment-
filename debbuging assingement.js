
// Activity Setup
// 1. Identify the error type
// 2. Explain what's wrong
// 3. Fix the error
// 4. Test the solution

// Bug 1: Syntax Error
// Missing closing parenthesis in the function
//  I added the closing parenthesis
function calculateArea(width, height) {
  return width * height;
}

// Test
let width = 600;
let height = 500;
let area = calculateArea(width, height);
console.log("Area:", area); // 300000

// Bug 2: Logical Error
//  Celsius to Fahrenheit formula was wrong (used -32 instead of +32)
//  Changed it to +32
function celsiusToFahrenheit(celsius) {
  return (celsius * 9/5) + 32;
}

// Test
let celsius = 0;
console.log("Fahrenheit:", celsiusToFahrenheit(celsius)); // 32


// Bug 3: Runtime Error (TypeError)
// Tried to use .toFixed() on a property that didn't exist
//  Added the quantity property to the object
let product = {
  name: "Beans",
  price: 5000,
  quantity: 3
};

// Test
console.log("Quantity:", product.quantity.toFixed(2)); // 3.00

// Bug 4: Syntax Error
//Missing comma in the array
// Added the comma
let items = ["Maize", "Beans", "G-nuts"];

// Test
console.log("Items:", items);


// Bug 5: Logical Error
// findMax was returning the smaller number
// Changed it to return the bigger number
function findMax(a, b) {
  if (a > b) {
    return a;
  }
  return b;
}

// Test
console.log("Max of 10 and 5:", findMax(10, 5)); // 10
console.log("Max of 3 and 7:", findMax(3, 7));   // 7
