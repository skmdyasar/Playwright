

import {test,expect} from "@playwright/test"



//TestData: JS Array
let testData=[
    {id:1,email:"test1@gmail.com",password:"test123"},
    {id:2,email:"test2@gmail.com",password:"test123"},
    {id:3,email:"test3@gmail.com",password:"test123"},
    {id:4,email:"test4@gmail.com",password:"test123"},
    {id:5,email:"test5@gmail.com",password:"test123"}
]



for(let data of testData)//data is row = let data: { email: string; password: string;}
{
    //console.log(data.email+":"+data.password);

    //In Pw every test name should be unique
    test(`Test for CRM login with DDT number ${data.id}`,async({page})=>{

    await page.goto("https://automationplayground.com/crm/login.html");

    await page.getByPlaceholder("Enter email").fill(data.email);
    await page.getByPlaceholder("Password").fill(data.password);
    await page.getByRole('button',{name:"Submit"}).click();

})
}


