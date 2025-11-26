let age = 25;

function displayAge() {
  console.log("Current Age (Global Context Access):", age);
}

function changeAge(newAge) {
  console.log("Updating age within function context...");
  age = newAge;
}

displayAge();
changeAge(30);
displayAge();