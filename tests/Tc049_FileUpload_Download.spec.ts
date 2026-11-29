
import {test,expect} from "@playwright/test"

test("Test for single file upload",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

    await page.getByText("Upload Files").scrollIntoViewIfNeeded();

    //file choose
    //Upload file or multiple files into <input type=file>. For inputs with a [webkitdirectory] attribute, only a single directory path is supported.
    await page.locator("#singleFileInput").setInputFiles("src/Files/Appiumsetup.txt");

    //button
    await page.getByText("Upload Single File").click();

    let statusMessage:string=await page.locator("#singleFileStatus").innerText();
   //Single file selected


    //assert for text
    await expect(page.locator("#singleFileStatus")).toHaveText(/Single file selected/);
    console.log("File status is: "+statusMessage);
    

await page.waitForTimeout(2000);
})


test("Test for Multiple files upload",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

    await page.getByText("Upload Files").scrollIntoViewIfNeeded();

    //file choose
    //Upload file or multiple files into <input type=file>. For inputs with a [webkitdirectory] attribute, only a single directory path is supported.
    await page.locator("#multipleFilesInput").setInputFiles(["src/Files/Appiumsetup.txt","src/Files/Automate API E2E scenarios.pdf"]);

    await page.getByText("Upload Multiple Files").click();

    let statusMessage=await page.locator("#multipleFilesStatus").innerText();
    
    await expect(page.locator("#multipleFilesStatus")).toHaveText(/Multiple files selected/);
    console.log("Message is: "+statusMessage);
    
await page.waitForTimeout(2000);
})


test("Test file upload where type=file not available",async({page})=>{

    await page.goto("https://naveenautomationlabs.com/opencart/ui/file-upload.html");


    let [fileuploadWindow]=await Promise.all([
                                        //to monitor that file chooser window start even
                                        page.waitForEvent('filechooser'),

                                        page.locator("#custom-upload-btn").click()
                                    ])

    //on that window we select file
    await fileuploadWindow.setFiles("src/Files/Appiumsetup.txt");


await page.waitForTimeout(2000);


})


test("Test for File Download",async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/download");

    //this step download file on Pw browser
    //await page.locator("//a[text()='hello.txt']").click();

    //I want file to be downloaded in my project
    let [downloadedFile]=await Promise.all([
                            //event 
                            page.waitForEvent('download'),
                            page.locator("//a[text()='hello.txt']").click()
                        ])

                        //get the file nemae: suggestedFilename()
    console.log("File name is: "+downloadedFile.suggestedFilename());

    //save file in download folder
    //Copy the download to a user-specified path.
    await downloadedFile.saveAs("src/download/"+downloadedFile.suggestedFilename())
    
    await page.waitForTimeout(2000);

})