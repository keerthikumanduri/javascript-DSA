// normal function

function add(a, b) {
  return a + b;
}

// currying function

function add(a) {
  return function (b) {
    return console.log(a + b);
  };
}

add(3)(5);

function multiply(a) {
  return function (b) {
    return function (c) {
      return console.log(a * b * c);
    };
  };
}

multiply(1)(2)(3);

const triple = multiply(3);

console.log(triple(3)(3));
