function greet(name) {
    console.log(`Welcome ${name}`)
}

let argv = process.argv.slice(2)


if (argv.length > 0) {
    greet(argv[0])
} else {
    console.log("We didn't get your name")
    process.exit(1)
}


