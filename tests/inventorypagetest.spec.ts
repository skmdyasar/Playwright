import {test, expect} from "../src/fixtures/pageFixture.js";
import loginData from "../src/testData/loginData.json" with {type: "json"};
import {excelDDT} from "../src/utility/ExcelDDT.js";

test.beforeEach(async({loginPage})=>{
   await loginPage.openLoginPage();
   await loginPage.login(loginData.validUserValidPassword.username,loginData.validUserValidPassword.password);
   // await loginPage.login(process.env.APPUSERNAME!,process.env.APPPASSWORD!);//reading environents
})

test("Test for Total product count",async({inventoryPage})=>{
   let count=await inventoryPage.getProductCount();
   expect(count).toBe(6);
   console.log("Product count matched!: Total products are: "+count);
})

test("Test for product details",async({inventoryPage})=>{
   let allProducts=await inventoryPage.printProductDetails();
   expect(allProducts).toContain("Sauce Labs Bolt T-Shirt");
   console.log("Product Found!");
})

test("Test for Adding product into Cart",async({inventoryPage,loginPage,page, reusable})=>{

   await inventoryPage.addProductToCart("Sauce Labs Bolt T-Shirt");
   let pageUrl=await reusable.getPageURL();
   await expect(page).toHaveURL(/inventory\-item/);
   console.log("InventoryPage url matched!: "+pageUrl);

})

// for all dataset :DDT
let options=excelDDT("sortdropdown");
for(let data of options) {
   test(`Test for ProductSort as per label ${data.Option}`,async({inventoryPage})=>{
      await inventoryPage.sortProducts(data.Option);
      let products=await inventoryPage.printProductDetails();
      console.log(products);
   })
}
