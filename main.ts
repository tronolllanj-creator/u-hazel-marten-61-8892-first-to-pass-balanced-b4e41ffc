import fs from "fs";

const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input" + "/" + name, "utf8");
const lines = text.split("\n");
if (text.endsWith("\n")) {
    lines.pop();
}

const matching = {
    ")": "(",
    "]": "[",
    "}": "{"
};

const verdicts = [];

for (const line of lines) {
    const stack = [];
    let ok = true;
    for (const char of line) {
        if (char === "(" || char === "[" || char === "{") {
            stack.push(char);
        } else if (char in matching) {
            if (stack.pop() !== matching[char]) {
                ok = false;
                break;
            }
        }
    }
    verdicts.push(ok && stack.length === 0);
}

fs.writeFileSync("/output" + "/" + name.replace(/\.[^/.]+$/, ".out"), verdicts.join("\n") + "\n");
