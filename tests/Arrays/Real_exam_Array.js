let browser = ['chrome', 'firefox', 'edge', 'safari', 'opera']
console.log(browser.length);
console.log(browser);

//remove last element
browser.pop();
console.log(browser);

//remove first element
let removed = browser.shift();
console.log(removed);
console.log(browser);

for (let i = 0; i < browser.length; i++) {
    console.log(browser[i]);

    if (browser[i] === "edge") {
        console.log("Opera is removed from the list")
    }

}


