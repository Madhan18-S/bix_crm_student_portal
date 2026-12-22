import{test as setup,expect} from '@playwright/test';

const authFile='playwright/auth/user.json'

setup('storing authentication',async({page})=>{

    await page.goto('student-portal')

   await page.getByPlaceholder('you@example.com or BIX-2026-0001').fill('STU-00018')


    await page.locator('input[type="password"]').fill('123456778');

    await page.getByRole('button',{name:'Sign In '}).click()

    await expect(page).toHaveURL('https://bixacademy.socialmm.in/student-portal')

    await page.context().storageState({path:authFile})


})