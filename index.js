const fs = require("fs");
const { countSafeReportsWithDampener } = require("./solution");

const input = fs.readFileSync("input.txt", "utf8");

const result = countSafeReportsWithDampener(input);

console.log("Safe reports:", result);