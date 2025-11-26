function createBankAccount() {
  let balance = 0; // Private balance variable
  const transactionHistory = []; // Private array for history

  function recordTransaction(type, amount, effectiveBalance) {
    transactionHistory.push({
      type: type,
      amount: amount,
      date: new Date().toISOString(),
      balance: effectiveBalance
    });
  }

  return {
    deposit: function(amount) {
      if (amount > 0) {
        balance += amount;
        recordTransaction('deposit', amount, balance);
        console.log(`Deposited: ${amount}. New balance: ${balance}`);
      } else {
        console.log("Deposit amount must be positive.");
      }
    },
    withdraw: function(amount) {
      if (amount > 0 && amount <= balance) {
        balance -= amount;
        recordTransaction('withdraw', amount, balance);
        console.log(`Withdrawn: ${amount}. New balance: ${balance}`);
      } else if (amount > balance) {
        console.log("Insufficient balance");
      } else {
        console.log("Withdrawal amount must be positive.");
      }
    },
    checkBalance: function() {
      console.log(`Current balance: ${balance}`);
      return balance;
    },
    getHistory: function() {
      console.log("Transaction History:", transactionHistory);
      return transactionHistory;
    }
  };
}

// Example Usage:
const account = createBankAccount();
account.deposit(500); // Output: Deposited: 500. New balance: 500
account.withdraw(200); // Output: Withdrawn: 200. New balance: 300
account.withdraw(400); // Output: Insufficient balance
console.log(account.balance); // Output: undefined
account.getHistory(); 
/*How Closures Ensure the Balance Variable is Private
The balance variable is defined within the scope of the createBankAccount function using let balance = 0;. This makes it a local variable.
Lexical Scoping: The inner functions (deposit, withdraw, checkBalance, getHistory) are defined inside createBankAccount and form closures. They inherit access to their parent scope's variables.
Encapsulation: The outer function returns an object containing only the public methods. The variable balance itself is never returned or exposed as a property of the public object.
Persistence: When createBankAccount finishes running, its execution context is removed from the call stack, but the JavaScript engine sees that the inner functions still reference the balance variable. It keeps that variable in memory (on the heap) as part of the closure's preserved lexical environment.
The only way to interact with balance is through the controlled, public methods provided by the closure, ensuring data privacy.
Modifying the Function for Transaction History
As demonstrated in the main code block above, we added a const transactionHistory = []; array and a helper function recordTransaction.
Closures enable this feature in the exact same way they enable the private balance:



The transactionHistory array lives in the parent scope of createBankAccount.
The methods deposit, withdraw, and getHistory all close over this same single array instance.
The array persists in memory as long as the account object (account in the example usage) exists.
Every time deposit or withdraw is called, they modify the single, persistent, private transactionHistory array, allowing the account to retain a complete log of its state changes across multiple invocations. The history is also private and can only be viewed via the getHistory method.
*/