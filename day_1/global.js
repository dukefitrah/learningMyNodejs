// Global properties don't need to be declared in a special way. They can be created and used anywhere in your code.
// you don't need to use require() or import to access global properties. They are available throughout your entire codebase.

// Example of creating a global property
// global.myGlobalVariable = "Hello, I'm a global variable!";
// console.log("current directory :",__dirname);
// console.log("current file :",__filename);


// PROCESS OBJECT
// The process object is a global object in Node.js that provides information about the current Node.js process and 
// allows you to interact with it. It contains various properties and methods that can be used to access information about
//  the environment, manage the process, and handle events.

// Example of using the process object
let argv = process.argv; // Access command-line arguments
console.log("Command-line arguments:", argv);

let env = process.env; // Access environment variables
console.log("Environment variables:", env);

let cwd = process.cwd(); // Get the current working directory       
console.log("current working directory:", cwd)

//let exit_code = process.exit()erminate t
// he application immediately with a specific
// exit code (0 for success, 1 for failure).