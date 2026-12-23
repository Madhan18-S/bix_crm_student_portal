import{test,expect} from '@playwright/test';

const authFile='playwright/auth/user.json'

test('CRM student poratl login',async({page})=>{

  await page.goto('student-portal')

  await expect(page).toHaveURL('/student-portal/login')

  await expect(page.getByAltText('BIX Academy')).toBeVisible()

  await expect(page.getByText('Student Portal')).toHaveText('Student Portal')

  await expect(page.getByText('Log in to view your classes, attendance, and progress'))
    .toHaveText('Log in to view your classes, attendance, and progress')

  await expect(page.getByText('Email, mobile, or Student ID')).toHaveText('Email, mobile, or Student ID')
   
  await expect(page.getByText('Password').first()).toBeVisible()

  await expect(page.getByRole('button',{name:'Sign In '})).toBeVisible()

  await expect(page.getByText('Forgot password?')).toHaveText('Forgot password?')

  await expect(page.locator('.text-center.text-xs.mt-6.text-dark-400'))
  .toHaveText("Don't have an account yet? You'll receive an activation link over WhatsApp and email once your enrollment is confirmed.")
})

test.describe('',()=>{

   test.use({storageState: authFile});

  test.beforeAll('storing authentication',async({browser})=>{

    // test.use('playwright/auth/user.json')
    test.setTimeout(60000);

        const context =await browser.newContext()

        const loginPage= await context.newPage()
  
      await loginPage.goto(
        'https://bixacademy.socialmm.in/student-portal/login',
        { waitUntil: 'domcontentloaded', timeout: 20000 }
    );
  
      await loginPage.getByPlaceholder(
        'you@example.com or BIX-2026-0001'
    ).fill('STU-00018', { timeout: 10000 });  
  
      await loginPage.locator('input[type="password"]').fill('123456778');
  
      await loginPage.getByRole('button',{name:'Sign In '}).click()

      await loginPage.waitForTimeout(3000);
  
      // await expect(loginPage).toHaveURL('https://bixacademy.socialmm.in/student-portal',{timeout:20000})
  
      await loginPage.context().storageState({path:authFile})
  
  
  })

  test.beforeEach('',async({page})=>{

    await page.goto('student-portal')

  })

  test('Home',async({page})=>{  

  // await expect(page).toHaveURL('/student-portal/login')

  //  await page.getByPlaceholder('you@example.com or BIX-2026-0001').fill('STU-00018')

    // await page.locator('password').fill('123456778')

    // await page.locator('input[type="password"]').fill('123456778');

    // await page.locator('.w-full.pl-9.pr-9.py-2.5.rounded-lg.border.text-sm.outline-none.focus:ring-2.focus:ring-primary-500/30.bg-white.border-dark-200.text-dark-900').fill('123456778')

    // await page.getByRole('button',{name:'Sign In '}).click()

    await expect(page).toHaveURL('https://bixacademy.socialmm.in/student-portal');

    // await page.waitForTimeout(6000);

    await expect(page.getByRole('complementary').locator('img')).toBeVisible()

    // await expect(page.locator('.h-7.w-auto.shrink-0')).toBeVisible()

    await expect(page.locator('.text-sm.font-bold.truncate.text-dark-900')).toHaveText('Student Portal')
    
    await expect(page.locator('[title="Hariharan K"]')).toHaveText('HK')

    // await expect(page.locator('[class="text-sm text-white/80"]')).toHaveText('Good afternoon,')

    await expect(page.getByRole('heading',{name:'Hariharan 👋'})).toBeVisible()

    await expect(page.getByRole('heading',{name:'Hariharan 👋'})).toHaveText('Hariharan 👋')

    // await expect(page.locator('[class="text-sm text-white/85 mt-2"]'))
    // .toHaveText('Generative AI & Agentic AI Engineer – Fresher')

    await expect(page.locator('[class="text-sm text-white/85 mt-2"]')).toBeVisible()

    await expect(page.locator('[class="text-sm font-bold flex items-center gap-2 text-dark-900"]'))
    .toBeVisible()

    await expect(page.locator('[class="text-sm font-bold flex items-center gap-2 text-dark-900"]'))
    .toHaveText('Next class')

    await expect(page.locator('[class="text-sm font-bold flex items-center gap-2 text-dark-900"]')).toBeVisible()

    await expect(page.locator('[class="text-sm font-bold flex items-center gap-2 text-dark-900"]'))
    .toHaveText('Next class')

    await expect(page.locator('[class="text-xs font-semibold text-primary-500 flex items-center"]').first())
    .toBeVisible()

    await expect(page.locator('[class="text-xs font-semibold text-primary-500 flex items-center"]').first())
    .toHaveText('Timetable')

    await expect(page.locator('[class="text-xs font-bold uppercase text-primary-500"]')).toBeVisible()

    // await expect(page.locator('[class="text-xs font-bold uppercase text-primary-500"]'))
    // .toHaveText('Tomorrow')

    await expect(page.locator('[class="text-base font-semibold text-dark-900"]')).toBeVisible()

    await expect(page.locator('[class="text-base font-semibold text-dark-900"]'))
    .toHaveText('Python Fundamentals & API Basics')

    await expect(page.locator('[class="text-lg font-bold text-dark-900"]')).toBeVisible()

    await expect(page.locator('[class="text-lg font-bold text-dark-900"]')).toHaveText('11:30 AM')

    await expect(page.locator('[class="text-xs mt-0.5 text-dark-500"]').first()).toBeVisible()

    await expect(page.locator('[class="text-xs mt-0.5 text-dark-500"]').first()).toHaveText('Until 12:30 PM')

    await expect(page.locator('[class="text-xs mt-0.5 text-dark-500"]').nth(1)).toBeVisible()

    await expect(page.locator('[class="text-xs mt-0.5 text-dark-500"]').nth(1)).toHaveText('Attendance')
    
    await expect(page.locator('[class="text-xs mt-0.5 text-dark-500"]').nth(2)).toBeVisible()

    await expect(page.locator('[class="text-xs mt-0.5 text-dark-500"]').nth(2)).toHaveText('Course progress')

    await expect(page.locator('[class="text-xs mt-0.5 text-dark-500"]').nth(3)).toBeVisible()

    await expect(page.locator('[class="text-xs mt-0.5 text-dark-500"]').nth(3)).toHaveText('Assignments to do')

    await expect(page.locator('[class="text-xs mt-0.5 text-dark-500"]').nth(4)).toBeVisible()

    await expect(page.locator('[class="text-xs mt-0.5 text-dark-500"]').nth(4)).toHaveText('Average test score')

    await expect(page.locator('[class="text-sm font-bold text-dark-900"]').nth(1)).toBeVisible()

    await expect(page.locator('[class="text-sm font-bold text-dark-900"]').nth(1)).toHaveText('To do')

    await expect(page.locator('[class="text-sm text-dark-500"]').first()).toBeVisible()

    await expect(page.locator('[class="text-xs font-semibold text-primary-500 flex items-center"]').nth(1)).toBeVisible()

    await expect(page.locator('[class="text-xs font-semibold text-primary-500 flex items-center"]').nth(1)).toHaveText('Assignments')

    await expect(page.locator('[class="text-sm font-bold text-dark-900"]').nth(2)).toBeVisible()

    await expect(page.locator('[class="text-sm font-bold text-dark-900"]').nth(2)).toHaveText('Latest results')

    await expect(page.locator('[class="text-xs font-semibold text-primary-500 flex items-center"]').nth(2)).toBeVisible()

    await expect(page.locator('[class="text-xs font-semibold text-primary-500 flex items-center"]').nth(2)).toHaveText('Tests')

    await expect(page.locator('[class="text-sm text-dark-500"]').last()).toBeVisible()

    await expect(page.locator('[class="text-sm text-dark-500"]').last()).toHaveText('No marks yet.')

    await expect(page.locator('[class="text-sm font-bold mb-3 text-dark-900"]')).toBeVisible()

    await expect(page.locator('[class="text-sm font-bold mb-3 text-dark-900"]')).toHaveText('Course progress')

    await expect(page.locator('[class="truncate text-dark-900"]').first()).toBeVisible()

    await expect(page.locator('[class="truncate text-dark-900"]').first()).toHaveText('Python Fundamentals & API Basics')

    await expect(page.locator('[class="truncate text-dark-900"]').nth(1)).toBeVisible()

    await expect(page.locator('[class="truncate text-dark-900"]').nth(1)).toHaveText('AI, ML, NLP & LLM Fundamentals')

    await expect(page.locator('[class="truncate text-dark-900"]').nth(2)).toBeVisible()

    await expect(page.locator('[class="truncate text-dark-900"]').nth(2)).toHaveText('Prompt Engineering, Hugging Face & OpenAI API')

    await expect(page.locator('[class="truncate text-dark-900"]').nth(3)).toBeVisible()

    await expect(page.locator('[class="truncate text-dark-900"]').nth(3)).toHaveText('Building AI Chatbots with Memory')

    await expect(page.locator('[class="truncate text-dark-900"]').nth(4)).toBeVisible()

    await expect(page.locator('[class="truncate text-dark-900"]').nth(4)).toHaveText('Embeddings, Vector Databases & RAG Fundamentals')

    await expect(page.locator('[class="truncate text-dark-900"]').nth(5)).toBeVisible()

    await expect(page.locator('[class="truncate text-dark-900"]').nth(5)).toHaveText('Introduction to LangChain & AI Agents')
    
    await expect(page.locator('[class="truncate text-dark-900"]').nth(6)).toBeVisible()

    await expect(page.locator('[class="truncate text-dark-900"]').nth(6)).toHaveText('Agentic AI, Tool Calling & MCP Fundamentals')

    await expect(page.locator('[class="truncate text-dark-900"]').nth(7)).toBeVisible()

    await expect(page.locator('[class="truncate text-dark-900"]').nth(7)).toHaveText('Generative AI Capstone Project & Deployment')

    await expect(page.locator('[class="text-sm font-bold text-dark-900"]').last()).toBeVisible()

    await expect(page.locator('[class="text-sm font-bold text-dark-900"]').last()).toHaveText('New materials')

    await expect(page.locator('[class="text-sm font-bold text-dark-900"]').last()).toBeVisible()

    await expect(page.locator('[class="text-sm font-bold text-dark-900"]').last()).toHaveText('New materials')

    await page.getByRole('link',{name:'Timetable'}).first().click()

    await expect(page).toHaveURL('https://bixacademy.socialmm.in/student-portal/timetable')

    await page.getByRole('link',{name:'Home'}).click()

    await expect(page).toHaveURL('https://bixacademy.socialmm.in/student-portal')

    await page.getByRole('link',{name:'Assignments'}).nth(1).click()

    await expect(page).toHaveURL('https://bixacademy.socialmm.in/student-portal/assignments')

    await page.getByRole('link',{name:'Home'}).click()

    await expect(page).toHaveURL('https://bixacademy.socialmm.in/student-portal')

    // await page.getByRole('link',{name:'Tests'}).nth(2).click()

    await page.locator('a').filter({hasText:"Tests"}).nth(2).click()

    await expect(page).toHaveURL('https://bixacademy.socialmm.in/student-portal/tests')

    await page.getByRole('link',{name:'Home'}).click()

    await expect(page).toHaveURL('https://bixacademy.socialmm.in/student-portal')

    // await page.getByRole('link',{name:'All materials'}).nth(3).click()
    // await page.locator('a').filter({hasText:"All materials"}).nth(3).click()

    await page.locator('[class="text-xs font-semibold text-primary-500 flex items-center"]').filter({hasText:'All materials'}).click()

    await expect(page).toHaveURL('https://bixacademy.socialmm.in/student-portal/materials')

    await page.getByRole('link',{name:'Home'}).click()

    await expect(page).toHaveURL('https://bixacademy.socialmm.in/student-portal')

})

test('Timetable',async({page})=>{
  

  // await page.locator('[class="flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors text-dark-600 hover:bg-dark-100"]')
  // .first().click()

 await page.getByRole('link', { name: 'Timetable' }).first().click();

 await expect(page.locator('[class="text-2xl font-bold tracking-tight text-dark-900"]')).toBeVisible()

 await expect(page.locator('[class="text-2xl font-bold tracking-tight text-dark-900"]')).toHaveText('Timetable')

 await expect(page.locator('[class="text-sm mt-1 text-dark-500"]')).toBeVisible()

 await expect(page.locator('[class="text-sm mt-1 text-dark-500"]'))
 .toHaveText('Your upcoming classes. Join online classes from here; recordings of past classes are below.')

})

test('assignment',async({page})=>{

  await page.getByRole('link',{name:'Assignments'}).nth(1).click()

  await expect(page.locator('[class="text-2xl font-bold tracking-tight text-dark-900"]')).toBeVisible()

  await expect(page.locator('[class="text-2xl font-bold tracking-tight text-dark-900"]')).toHaveText('Assignments')

  await expect(page.locator('[class="text-sm mt-1 text-dark-500"]')).toBeVisible()

  await expect(page.locator('[class="text-sm mt-1 text-dark-500"]'))
  .toHaveText('Read the instructions, hand in your work, and see your trainer’s feedback.')

  await page.getByRole('button',{name:'To do'}).click()

  await page.getByRole('button',{name:'Handed in'}).click()

  await page.getByRole('button',{name:'Approved'}).click()

  await page.getByRole('button',{name:'All'}).click()

})

test('Tests',async({page})=>{

    await page.locator('a')
    .filter({ hasText: 'Tests' })
    .last()
    .click();

    await expect(page.locator('[class="text-2xl font-bold tracking-tight text-dark-900"]')).toBeVisible()

    await expect(page.locator('[class="text-2xl font-bold tracking-tight text-dark-900"]')).toHaveText('Tests')

    await expect(page.locator('[class="text-sm mt-1 text-dark-500"]')).toBeVisible()

    await expect(page.locator('[class="text-sm mt-1 text-dark-500"]'))
    .toHaveText('Your tests and question papers. Submit your answers here, then see your marks.')

    await expect(page.getByRole('button',{name:'Assesment-02.pdf'})).toBeVisible()

    await expect(page.getByRole('button',{name:'Change answers'}).first()).toBeVisible()



})

test('Materials',async({page})=>{

  // await page.getByRole('link',{name:'Materials'}).nth(3).click();
  await page.locator('a')
    .filter({ hasText: 'Materials' })
    .last()
    .click();

    await expect(page.locator('[class="text-2xl font-bold tracking-tight text-dark-900"]')).toBeVisible()

    await expect(page.locator('[class="text-2xl font-bold tracking-tight text-dark-900"]')).toHaveText('Materials')

    await expect(page.locator('[class="text-sm mt-1 text-dark-500"]')).toBeVisible()

    await expect(page.locator('[class="text-sm mt-1 text-dark-500"]'))
    .toHaveText('Slides, notes, recordings and links for your course.')

    await expect(page.getByRole('button',{name:'All'})).toHaveText('All')

    await page.getByRole('button',{name:'All'}).click()

    await expect(page.getByRole('button',{name:'From your trainer'})).toHaveText('From your trainer')

    await page.getByRole('button',{name:'From your trainer'}).click()
    
    await expect(page.getByRole('button',{name:'Course materials'})).toHaveText('Course materials')

    await page.getByRole('button',{name:'Course materials'}).click()

    await page.getByPlaceholder('Search materials').fill('Java')

})

test('attendence',async({page})=>{

  await page.locator('a').filter({hasText: 'Attendance'}).last().click()

  await expect(page.locator('[class="text-xl font-bold text-dark-900"]')).toBeVisible()

  await expect(page.locator('[class="text-xl font-bold text-dark-900"]')).toHaveText('Attendance')

  await expect(page.locator('[class="text-xs mt-0.5 text-dark-400"]').first()).toBeVisible()

  await expect(page.locator('[class="text-xs mt-0.5 text-dark-400"]').first()).toHaveText('Attendance Rate')

  await expect(page.locator('[class="text-xs mt-0.5 text-dark-400"]').nth(1)).toBeVisible()

  await expect(page.locator('[class="text-xs mt-0.5 text-dark-400"]').nth(1)).toHaveText('Present')
  
  await expect(page.locator('[class="text-xs mt-0.5 text-dark-400"]').nth(2)).toBeVisible()

  await expect(page.locator('[class="text-xs mt-0.5 text-dark-400"]').nth(2)).toHaveText('Absent')

  await expect(page.locator('[class="text-xs mt-0.5 text-dark-400"]').last()).toBeVisible()

  await expect(page.locator('[class="text-xs mt-0.5 text-dark-400"]').last()).toHaveText('Late')

  await expect(page.locator('[class="text-sm font-bold mb-3 text-dark-900"]')).toBeVisible()

  await expect(page.locator('[class="text-sm font-bold mb-3 text-dark-900"]')).toHaveText('History')


})

test('leave',async({page})=>{

  //  await page.locator('a').filter({hasText: 'Leave'}).last().click()
  await page.getByRole('link', { name: 'Leave' }).last().click();

  await expect(page.locator('[class="text-2xl font-bold tracking-tight text-dark-900"]')).toBeVisible()

  await expect(page.locator('[class="text-2xl font-bold tracking-tight text-dark-900"]')).toHaveText('Leave')

  await expect(page.locator('[class="text-sm mt-1 text-dark-500"]')).toBeVisible()

  await expect(page.locator('[class="text-sm mt-1 text-dark-500"]'))
  .toHaveText('Ask for leave. Your trainer approves it; approved days are marked “Excused” and do not lower your attendance.')

  await expect(page.locator('[class="text-xs font-semibold text-dark-500"]').first()).toBeVisible()

  await expect(page.locator('[class="text-xs font-semibold text-dark-500"]').first()).toHaveText('First day')

  await expect(page.locator('[class="text-xs font-semibold text-dark-500"]').last()).toBeVisible()

  await expect(page.locator('[class="text-xs font-semibold text-dark-500"]').last()).toHaveText('Last day')

  await expect(page.locator('[class="block text-xs font-semibold text-dark-500"]')).toBeVisible()

  // await expect(page.getByPlaceholder('e.g. Family function, fever, college exam…')).toHaveText('e.g. Family function, fever, college exam…')

  const firstDay = await page.getByLabel('First day');

  await firstDay.click();

  await firstDay.evaluate((el) => (el as HTMLInputElement).showPicker());

  await page.keyboard.press('ArrowRight');

  await page.keyboard.press('ArrowRight');

  await page.keyboard.press('Enter');

  const lastDay = page.getByLabel('Last day');

  await lastDay.click();

  await lastDay.evaluate((el) => (el as HTMLInputElement).showPicker());

  await page.keyboard.press('ArrowRight');

  await page.keyboard.press('ArrowRight');

  await page.keyboard.press('Enter');

  await page.getByPlaceholder('e.g. Family function, fever, college exam…').fill('fever')

  await expect(page.getByRole('button',{name : ' Send to my trainer'})).toHaveText(' Send to my trainer')

  await page.getByRole('button',{name : ' Send to my trainer'}).click();


})

test('Payments',async({page})=>{

  await page.getByRole('link',{name: 'Payments'}).click()

  await expect(page.locator('[class="text-xl font-bold text-dark-900"]')).toBeVisible()

  await expect(page.locator('[class="text-xl font-bold text-dark-900"]')).toHaveText('Payments')

  await expect(page.locator('[class="text-2xl font-bold text-emerald-500"]')).toBeVisible()

  await expect(page.locator('[class="text-2xl font-bold text-emerald-500"]')).toHaveText('₹35,000')

  await expect(page.locator('[class="text-xs mt-0.5 text-dark-400"]').first()).toBeVisible()

  await expect(page.locator('[class="text-xs mt-0.5 text-dark-400"]').first()).toHaveText('Total Paid')

  await expect(page.locator('[class="text-xs mt-0.5 text-dark-400"]').last()).toBeVisible()

  await expect(page.locator('[class="text-xs mt-0.5 text-dark-400"]').last()).toHaveText('Balance Due')

  await expect(page.locator('[class="text-2xl font-bold text-dark-900"]')).toHaveText('₹0')

  await expect(page.getByText('Invoices')).toBeVisible()

  await expect(page.getByText('Invoices')).toHaveText('Invoices')

  await expect(page.locator('[class="text-sm font-semibold font-mono text-dark-900"]')).toBeVisible()

  await expect(page.locator('[class="text-sm font-semibold font-mono text-dark-900"]')).toHaveText('INV-ENR-13')

  await expect(page.locator('[class="text-dark-500"]').first()).toBeVisible()

  await expect(page.locator('[class="text-dark-500"]').first()).toHaveText('Amount: ₹35,000')

  await expect(page.locator('[class="text-dark-500"]').last()).toBeVisible()

  await expect(page.locator('[class="text-dark-500"]').last()).toHaveText('Paid: ₹35,000')

  await expect(page.locator('[class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500"]')).toHaveText('Paid')

})

test('certificate',async({page})=>{

  await page.getByRole('link',{name:'Certificate'}).click()

  await expect(page.locator('[class="text-xl font-bold text-dark-900"]')).toBeVisible()

  await expect(page.locator('[class="text-xl font-bold text-dark-900"]')).toHaveText('Certificate')

  await expect(page.locator('[class="text-sm text-dark-500"]')).toBeVisible()

  await expect(page.locator('[class="text-sm text-dark-500"]'))
  .toHaveText('Your certificate will appear here once you complete your course — attendance, modules, assessments, and fees all cleared.')

})

// test('Logout',async({page})=>{


//   // await page.locator('class="p-2 rounded-lg text-dark-600 hover:bg-dark-100"').click();

//   await page.getByRole('button',{name:'Switch theme'}).click()


// })

})

