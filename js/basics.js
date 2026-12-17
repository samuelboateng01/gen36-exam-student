function add(a, b) {
  return a + b;
}

function isEven(n) {
  return n % 2 === 0;
}

function fullName(first, last) {
  return first + " " + last;
}

function areaOfRectangle(width, height) {
  return width * height;
}

function celsiusToFahrenheit(c) {
  return c * 9 / 5 + 32;
}

export { add, isEven, fullName, areaOfRectangle, celsiusToFahrenheit };