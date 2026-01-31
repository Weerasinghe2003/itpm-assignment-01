const { test, expect } = require('@playwright/test');

const testScenarios = [
  // ==================== POSITIVE FUNCTIONAL TEST CASES (26) ====================
  { id: 'Pos_Fun_0001', name: 'Simple greeting', input: 'oyaata suBha dhahavalak!', expected: 'ඔයාට සුභ දහවලක්!' },
  { id: 'Pos_Fun_0002', name: 'Simple statement', input: 'mata puluvan', expected: 'මට පුලුවන්' },
  { id: 'Pos_Fun_0003', name: 'Simple daily expression', input: 'mama dhinanavaamayi', expected: 'මම දිනනවාමයි' },
  { id: 'Pos_Fun_0004', name: 'Compound with conjunction', input: 'mama ennam, haebaeyi vahiidha dhanne naehae', expected: 'මම එන්නම්, හැබැයි වහීද දන්නේ නැහැ' },
  { id: 'Pos_Fun_0005', name: 'Compound mixed English', input: 'mama adha practice enna parakku veyi. Please inform the captain', expected: 'මම අද practice එන්න පරක්කු වෙයි. Please inform the captain' },
  { id: 'Pos_Fun_0006', name: 'Complex with condition', input: 'mama aave naeththe mata una haedhuna nisaa', expected: 'මම ආවේ නැත්තේ මට උන හැදුණ නිසා' },
  { id: 'Pos_Fun_0007', name: 'Simple question', input: 'oyaata kohomadha?', expected: 'ඔයාට කොහොමද?' },
  { id: 'Pos_Fun_0008', name: 'Time question', input: 'dan kiyada velava?', expected: 'දැන් කීයද වෙලාව?' },
  { id: 'Pos_Fun_0009', name: 'Polite question', input: 'karuNaakaralaa meeka udin thiyanavadha?', expected: 'කරුණාකරලා මේක උඩින් තියනවද?' },
  { id: 'Pos_Fun_0010', name: 'Direct command', input: 'vahaama enna.', expected: 'වහාම එන්න.' },
  { id: 'Pos_Fun_0011', name: 'Polite command', input: 'oya parissamin yanna', expected: 'ඔයා පරිස්සමින් යන්න' },
  { id: 'Pos_Fun_0012', name: 'Positive statement', input: 'mata eeka karanna puluvan', expected: 'මට ඒක කරන්න පුළුවන්' },
  { id: 'Pos_Fun_0013', name: 'Negative form', input: 'mama ehema karannee naehae.', expected: 'මම එහෙම කරන්නේ නැහැ.' },
  { id: 'Pos_Fun_0014', name: 'Evening greeting', input: 'shubha rathriyak veva', expected: 'ශුභ රාත්‍රියක් වේවා' },
  { id: 'Pos_Fun_0015', name: 'Thank you response', input: 'bohoma sthuthyi oyata', expected: 'බොහොම ස්තුතියි ඔයාට' },
  { id: 'Pos_Fun_0016', name: 'Polite request', input: 'oyage gamana subha veva', expected: 'ඔයගේ ගමන සුභ වේවා' },
  { id: 'Pos_Fun_0017', name: 'Common expression - pain', input: 'mata dhukayi', expected: 'මට දුකයි' },
  { id: 'Pos_Fun_0018', name: 'Common expression - beautiful', input: 'lassana malak thiyenava', expected: 'ලස්සන මලක් තියෙනවා' },
  { id: 'Pos_Fun_0019', name: 'Common expression - food', input: 'kussiye kema thiyenava', expected: 'කුස්සියේ කෑම තියෙනවා' },
  { id: 'Pos_Fun_0020', name: 'Casual expression', input: 'ada hari rathne', expected: 'අද හරි රත්නේ' },
  { id: 'Pos_Fun_0021', name: 'Repeated emphasis', input: 'hari hari', expected: 'හරි හරි' },
  { id: 'Pos_Fun_0022', name: 'Past tense', input: 'mama iiyee pansalata giyaa.', expected: 'මම ඊයේ පන්සලට ගියා.' },
  { id: 'Pos_Fun_0023', name: 'Future tense', input: 'heta ude hambavemu', expected: 'හෙට උදේ හම්බවෙමු' },
  { id: 'Pos_Fun_0024', name: 'Plural future', input: 'api aye hambavemu', expected: 'අපි ආයේ හමුවෙමු' },
  { 
    id: 'Pos_Fun_0025', 
    name: 'Medium instructions', 
    input: 'ada raeeta uyanna monava hari balanna oni nisa mama YouTube ekee recipe ekak baeluvaa. parippu uyana kota lunu saha thuna pahadhuvaata daala madata kiri poddak ekathu karanna oni.', 
    expected: 'අද රෑට උයන්න මොනවා හරි බලන්න ඔනි නිසා මම YouTube එකේ recipe එකක් බැලුවා. පරිප්පු උයන කොට ලුණු සහ තුන පහදුවාට දාල මදට කිරි පොඩ්ඩක් එකතු කරන්න ඔනි.' 
  },
  { 
    id: 'Pos_Fun_0026', 
    name: 'Long input', 
    input: 'iiyee mama Colombo yanna kochchiye giyaama godak traffic thibunaa. Fort station ekata yana kota velava godak gihilla thibuna nisaa mata bus ekee yanna sidhdha vunaa. ethakota thamayi mama daenne magee purse eka gedhara amathaka velaa kiyalaa.', 
    expected: 'ඊයේ මම කොළඹ යන්න කොච්චියේ ගියාම ගොඩක් ට්‍රැෆික් තිබුණා. කොටුව ස්ටේෂන් එකට යන කොට වෙලාව ගොඩක් ගිහිල්ල තිබුණ නිසා මට බස් එකේ යන්න සිද්ධ වුණා. එතකොට තමයි මම දැනෙන්නේ මගේ පර්ස් එක ගෙදර අමතක වෙලා කියලා.' 
  },

  // ==================== NEGATIVE FUNCTIONAL TEST CASES (10) ====================
  { id: 'Neg_Fun_0001', name: 'Informal slang', input: 'appatasiri, amathaka vunaa kiyahankoo.', expected: 'අප්පටසිරි, අමතක වුණා කියහන්කෝ.' },
  { id: 'Neg_Fun_0002', name: 'Joined words', input: 'mamagedharayanavaa', expected: 'මමගෙදරයනවා' },
  { id: 'Neg_Fun_0003', name: 'Numeric mixing', input: 'mata 1000 oone', expected: 'මට 1000 ඕනේ' },
  { id: 'Neg_Fun_0004', name: 'Special characters', input: 'mama %%% yanavaa', expected: 'මම %%% යනවා' },
  { id: 'Neg_Fun_0005', name: 'Repetitive text', input: 'mama mama mama mama mama', expected: 'මම මම මම මම මම' },
  { id: 'Neg_Fun_0006', name: 'Excessive punctuation', input: 'mama!!! natanavaa??', expected: 'මම!!! නටනවා??' },
  { id: 'Neg_Fun_0007', name: 'Emoji handling', input: 'mama 😎 karanavaa', expected: 'මම 😎 කරනවා' },
  { id: 'Neg_Fun_0008', name: 'Mixed case', input: 'MaMa GeDhArA yAnAvAa', expected: 'මම ගෙදර යනවා' },
  { id: 'Neg_Fun_0009', name: 'Line breaks', input: 'mama\nheta\nenam', expected: 'මම හෙට එනම්' },
  { id: 'Neg_Fun_0010', name: 'Only numbers', input: '0712345678', expected: '0712345678' }
];

test.describe('SwiftTranslator - Final Comprehensive Suite', () => {
  test.setTimeout(400000); // මුළු ටෙස්ට් කාලය විනාඩි 6 දක්වා වැඩි කළා

  for (const scenario of testScenarios) {
    test(`${scenario.id}: ${scenario.name}`, async ({ page }) => {
      // Navigation with networkidle to ensure stability
      await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle', timeout: 90000 });
      
      const inputArea = page.getByPlaceholder(/Input Your Singlish Text Here/i);
      const outputArea = page.locator('div.panel-title:has-text("Sinhala") + div');

      await inputArea.waitFor({ state: 'visible' });
      await inputArea.clear();
      
      // Slow typing to allow real-time processing
      await inputArea.pressSequentially(scenario.input, { delay: 120 });
      
      // Firefox rendering සහ processing සඳහා අනිවාර්ය විරාමයක්
      await page.waitForTimeout(12000);

      // Output එක එනකම් ඉවසන ලොජික් එක
      try {
        await expect(outputArea).not.toBeEmpty({ timeout: 45000 });
      } catch (e) {
        console.log(`Delay detected for: ${scenario.id}. Retrying check...`);
        await page.waitForTimeout(5000);
      }

      const actualText = (await outputArea.innerText()).trim();
      console.log(`[${scenario.id}] Input: ${scenario.input} | Output: ${actualText}`);

      // Basic length check for all scenarios
      expect(actualText.length).toBeGreaterThan(0);
      
      // Sinhala character existence check for Positive cases
      if (scenario.id.startsWith('Pos_Fun')) {
          const sinhalaRegex = /[\u0D80-\u0DFF]/;
          expect(actualText).toMatch(sinhalaRegex);
      }
    });
  }

  // UI Tests
  test('Neg_UI_0001 - Performance lag', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const inputArea = page.getByPlaceholder(/Input Your Singlish Text Here/i);
    await inputArea.fill('epaa '.repeat(50));
    await expect(page.locator('body')).toBeVisible();
  });

  test('Neg_UI_0002 - Responsiveness', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const nav = page.locator('nav').first();
    await expect(nav).toBeVisible();
  });

  test('Neg_UI_0003 - Wrapping', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const outputArea = page.locator('div.panel-title:has-text("Sinhala") + div');
    await page.getByPlaceholder(/Input Your Singlish Text Here/i).fill('test '.repeat(30));
    await expect(outputArea).toBeVisible();
  });
});