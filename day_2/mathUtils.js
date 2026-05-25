//own modules
function add(x, y) {
    return x + y;
}

function subtract(x, y) {
    return x - y;
}

//exporting the functions so that they can be used in other files
module.exports = { add, subtract };