const checkPositive = (num) => {
  if (num >= 0) {
    return "Positive";
  } else {
    return "Negative";
  }
};

console.log(checkPositive(-5));