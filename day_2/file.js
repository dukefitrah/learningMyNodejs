//inbuilt modules
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "notes.txt");

//writing a file
const content = "Learning Nodejs";

fs.writeFile(filePath, content, 'utf8', (err) => {

    if (err) {
        console.log("Error writing file:", err);
        return;
    }
    console.log("File wriiten successfully")




    // reading file immediately after writing
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            console.log("Error reading :", err);
            return;
        }
        console.log("---File Content---");
        console.log(data)
    });
});