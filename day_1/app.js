const args = process.argv.slice(2)
const name = args[0] || "Guest";
const age = args[1] || "unknown";

console.log(`Hello ${name}, you are ${age} years old.`);
console.log("Operating System User:", process.env.USER || process.env.USERNAME);

console.log(args)

if(args.length === 0){
    console.log("no arguments provided. exiting the application.")
    process.exit(1)
}