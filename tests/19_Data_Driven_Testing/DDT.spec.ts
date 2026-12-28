// To Read the JSON file in javascript program  we need to use require node function

import { test, expect } from '@playwright/test';
import UserData from './Users.json';
 
//const UserData = require('./Users.json');

test('Verify Element by filter' , async ({page})=>  {

    console.log(UserData.username);
    console.log(UserData.password);


//const fileData  = fs.readFileSync('Users.json' ,"utf-8");
//const  user = JSON.parse(fileData);

});