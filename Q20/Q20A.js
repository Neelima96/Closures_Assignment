function createCounter() {
  let count = 0; // This variable is private to the createCounter scope

  return {
    increment: function() {
      count++;
      console.log(`Current count: ${count}`);
    },
    decrement: function() {
      count--;
      console.log(`Current count: ${count}`);
    },
    getCount: function() {
      console.log(`Current count: ${count}`);
      return count;
    }
  };
}

// Example Usage:
const counter = createCounter();
counter.increment(); // Output: Current count: 1
counter.increment(); // Output: Current count: 2
counter.decrement(); // Output: Current count: 1
// console.log(counter.count); // This would output undefined because count is private

/*How Closures Encapsulate the Counter Variable
Closures are being used here to achieve data privacy and encapsulation.
When createCounter() is called, a local variable let count = 0; is initialized within that function's scope.
The function returns an object containing three inner functions (increment, decrement, and getCount).
The Closure Mechanism: Each of these inner functions maintains a reference to the lexical environment in which they were created (the scope of the createCounter call).
Even after createCounter() has finished executing and its execution context is popped off the call stack, the count variable is preserved in memory because the returned methods still reference it.
The variable count is inaccessible from the outside world (e.g., you cannot do counter.count), but it can be read and modified only through the public methods provided in the returned object.
Multiple Counters and Independent Behavior
If multiple counters are created using the same function, each new instance maintains its own independent, encapsulated count variable. Each call to createCounter() creates a new lexical environment with a fresh count variable.
This means you can have several counters running in parallel without interfering with each other.
*/
const counterA = createCounter();
const counterB = createCounter();

console.log("--- Counter A Actions ---");
counterA.increment(); // Current count: 1
counterA.increment(); // Current count: 2

console.log("--- Counter B Actions ---");
counterB.increment(); // Current count: 1
counterB.decrement(); // Current count: 0

console.log("--- Counter A Final Check ---");
counterA.getCount(); // Current count: 2 (A is still 2, untouched by B)