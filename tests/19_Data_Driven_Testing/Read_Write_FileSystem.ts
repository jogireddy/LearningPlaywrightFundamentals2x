/// <reference types="node" />
//Write Operation in JSON
//const { test } = require('@playwright/test');

const { readFileSync } = require('fs');
const fs = require('fs');
const path = require('path');

const filepath = path.join(__dirname, 'Users.json');
console.log(filepath);

const fileData = readFileSync(filepath, 'utf-8');

const userData = JSON.parse(fileData);
console.log(userData.username);

//Write DATA to JSON file
const user = {
  name: "Pramod",
  role: "QA Trainer"
};

const jsonData = JSON.stringify(user, null, 2);

fs.writeFileSync("output.json", jsonData, 'utf-8');
console.log("JSON file created successfully");