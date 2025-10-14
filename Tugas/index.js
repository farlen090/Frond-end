let people = ["Greg", "Mary", "Devon", "James"];

// 1. Using a for-loop
for (let i = 0; i < people.length; i++) {
    console.log(people[i]);
}

// 2. Using forEach()
people.forEach(person => console.log(person));

// 3. Remove "Greg" from the array
people.shift(); // or people.splice(0, 1);

// 4. Remove "James" from the array
people.pop(); // or people.splice(people.length-1, 1);

// 5. Add "Matt" to the front of the array
people.unshift("Matt");

// 6. Add your name to the end of the array
people.push("Your Name"); // replace "Your Name" with your actual name

// 7. Using for-loop, exit after "Mary"
for (let i = 0; i < people.length; i++) {
    console.log(people[i]);
    if (people[i] === "Mary") {
        break;
    }
}

// 8. Copy array without "Mary" or "Matt"
let copy = people.slice(1, 3); // or people.filter(person => person !== "Mary" && person !== "Matt");

// 9. Redefine and use splice
people = ["Greg", "Mary", "Devon", "James"];
people.splice(2, 1, "Elizabeth", "Artie");
// Add "Matt" to front and your name to end
people.unshift("Matt");
people.push("Your Name");

// 10. Create withBob variable
let withBob = people.concat("Bob");