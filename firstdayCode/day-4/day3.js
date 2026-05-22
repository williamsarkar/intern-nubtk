let Age = [19, 25, 20, 21, 22];


let newList = Age
  .filter(age => age % 2 === 0)
  .map(age => age * 2);

console.log(newList);