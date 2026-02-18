// objects in javascript
// what i have learnt from video
// {}are used to store key value pairs
const myObject = { name: "dave" };
const anotherObj = {
  // on other objects
  live: true,
  answer: 42,
  hobbies: ["eat", "sleep", "code"],
  beverage: {
    morning: "coffe",
    evening: "tea",
  },
  action: function () {
    return "Hello World!";
  },
};
console.log(anotherObj.hobbies[0]);
console.log(anotherObj.beverage);
console.log(anotherObj.answer);
console.log(anotherObj.live);
console.log(myObject);
console.log(anotherObj.action());
// for loop
const band = {
  vocals: "kirabo annet",
  guitar: "kk aa",
  bass: "mm kirabo",
  drums: "kiki aia",
};
console.log(Object.keys(band));
console.log(Object.values(band));

for (let job in band) {
  console.log(band[job]);
}
