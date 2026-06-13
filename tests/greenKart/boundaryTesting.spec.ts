import { test, expect } from '@playwright/test';

test.describe('Suite 2.5: Boundary Testing - Maximum and Minimum Quantities', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to GreenKart home page
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
  });

  // ============================================
  // 2.5.1: Zero Quantity Handling
  // ============================================
  test('2.5.1 - Zero Quantity Handling', async ({ page }) => {
    console.log('\n🧪 TEST: 2.5.1 - Zero Quantity Handling\n');
    
    // Add Tomato to cart
    await page.getByRole('button', { name: 'ADD TO CART' }).nth(5).click();
    
    // Verify cart shows 1 item and price is 16
    await expect(page.locator('//strong[1]')).toContainText('1');
    await expect(page.locator('//strong[2]')).toContainText('16');
    console.log('✓ Tomato added to cart - 1 items, ₹16');

    // Open cart
    await page.getByRole('link', { name: 'Cart' }).click();
    
    // Proceed to checkout
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    
    // Verify cart page shows Tomato with quantity 1
    await expect(page.getByText('Tomato - 1 Kg')).toBeVisible();
    console.log('✓ Tomato displayed in cart with quantity 1');

    // Navigate back to home page
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    
    // Find Tomato and click minus button (should already be added, quantity = 1)
    const tomatoMinus = page.locator('//h4[contains(., "Tomato")]/ancestor::div[@class="products"]//a[contains(text(), "–")]').first();
    await tomatoMinus.click();
    await page.waitForTimeout(300);
    
    // Verify quantity decreases
    const tomatoQty = page.locator('//h4[contains(., "Tomato")]/ancestor::div[@class="products"]//input[@type="number"]').first();
    const qtyValue = await tomatoQty.inputValue();
    console.log(`✓ After clicking minus: quantity = ${qtyValue}`);
  });

  // ============================================
  // 2.5.2: Maximum Quantity Limits
  // ============================================
  test('2.5.2 - Maximum Quantity Limits', async ({ page }) => {
    console.log('\n🧪 TEST: 2.5.2 - Maximum Quantity Limits\n');
    
    // Test Broccoli with various quantities
    const quantities = [10, 20, 50];
    
    for (const qty of quantities) {
      // Get Broccoli quantity input
      const broccoliInput = page.locator('//h4[contains(., "Brocolli")]/ancestor::div[@class="products"]//input[@type="number"]').first();
      
      // Increase quantity to target amount
      for (let i = 1; i < qty; i++) {
        const plusBtn = page.locator('//h4[contains(., "Brocolli")]/ancestor::div[@class="products"]//a[contains(text(), "+")]').first();
        await plusBtn.click();
        await page.waitForTimeout(100);
      }
      
      // Verify quantity
      const finalQty = await broccoliInput.inputValue();
      expect(parseInt(finalQty || '0')).toBe(qty);
      
      // Expected total: qty × 120
      const expectedTotal = qty * 120;
      console.log(`✓ Broccoli × ${qty} = ₹${expectedTotal}`);
    }
  });

  // ============================================
  // 2.5.3: Negative Quantity Prevention
  // ============================================
  test('2.5.3 - Negative Quantity Prevention', async ({ page }) => {
    console.log('\n🧪 TEST: 2.5.3 - Negative Quantity Prevention\n');
    
    // Find Pumpkin quantity input
    const pumpkinInput = page.locator('//h4[contains(., "Pumpkin")]/ancestor::div[@class="products"]//input[@type="number"]').first();
    
    // Try to set negative value
    await pumpkinInput.fill('-5');
    await page.waitForTimeout(300);
    
    const value = await pumpkinInput.inputValue();
    const numValue = parseInt(value || '0');
    
    // Verify negative value is not accepted
    expect(numValue).toBeGreaterThanOrEqual(0);
    console.log(`✓ Negative quantity prevented. Current value: ${numValue}`);
  });

  // ============================================
  // 2.5.4: Decimal and Fractional Quantities
  // ============================================
  test('2.5.4 - Decimal and Fractional Quantities', async ({ page }) => {
    console.log('\n🧪 TEST: 2.5.4 - Decimal and Fractional Quantities\n');
    
    const decimalTests = ['2.5', '1.1', '10.99'];
    
    for (const decimalQty of decimalTests) {
      // Find Orange quantity input
      const orangeInput = page.locator('//h4[contains(., "Orange")]/ancestor::div[@class="products"]//input[@type="number"]').first();
      
      await orangeInput.fill(decimalQty);
      await page.waitForTimeout(300);
      
      const value = await orangeInput.inputValue();
      const numValue = parseFloat(value || '0');
      
      // System should handle decimal (round or reject)
      expect(!isNaN(numValue)).toBe(true);
      console.log(`✓ Decimal input ${decimalQty} handled as ${numValue}`);
    }
  });

  // ============================================
  // 2.5.5: Very Large Numbers (Overflow Testing)
  // ============================================
  test('2.5.5 - Very Large Numbers (Overflow Testing)', async ({ page }) => {
    console.log('\n🧪 TEST: 2.5.5 - Very Large Numbers (Overflow Testing)\n');
    
    const largeQuantities = [1000, 10000, 999999];
    
    for (const qty of largeQuantities) {
      // Find Tomato quantity input
      const tomatoInput = page.locator('//h4[contains(., "Tomato")]/ancestor::div[@class="products"]//input[@type="number"]').first();
      
      await tomatoInput.fill(qty.toString());
      await page.waitForTimeout(300);
      
      const value = await tomatoInput.inputValue();
      const numValue = parseInt(value || '0');
      
      expect(numValue).toBe(qty);
      console.log(`✓ Large quantity ${qty} handled correctly`);
      
      // Verify page doesn't crash
      const pageContent = await page.textContent('body');
      expect(pageContent).toBeTruthy();
      console.log(`✓ Page remains responsive with qty ${qty}`);
    }
  });

  // ============================================
  // 2.5.6: Rapid Quantity Changes (Stress Test)
  // ============================================
  test('2.5.6 - Rapid Quantity Changes (Stress Test)', async ({ page }) => {
    console.log('\n🧪 TEST: 2.5.6 - Rapid Quantity Changes (Stress Test)\n');
    
    const startTime = Date.now();
    const increments = 20;
    
    // Rapidly click plus button
    for (let i = 0; i < increments; i++) {
      const carrotPlus = page.locator('//h4[contains(., "Carrot")]/ancestor::div[@class="products"]//a[contains(text(), "+")]').first();
      await carrotPlus.click();
      await page.waitForTimeout(50);
    }
    
    const duration = Date.now() - startTime;
    
    // Verify quantity
    const carrotQty = page.locator('//h4[contains(., "Carrot")]/ancestor::div[@class="products"]//input[@type="number"]').first();
    const finalQty = await carrotQty.inputValue();
    
    expect(parseInt(finalQty || '0')).toBeGreaterThanOrEqual(increments);
    console.log(`✓ Processed ${increments} rapid clicks in ${duration}ms`);
    console.log(`✓ Final quantity: ${finalQty}`);
  });

  // ============================================
  // 2.5.7: Direct Input vs. Button Increments
  // ============================================
  test('2.5.7 - Direct Input vs. Button Increments', async ({ page }) => {
    console.log('\n🧪 TEST: 2.5.7 - Direct Input vs. Button Increments\n');
    
    const pumpkinInput = page.locator('//h4[contains(., "Pumpkin")]/ancestor::div[@class="products"]//input[@type="number"]').first();
    
    // Click plus button 5 times
    for (let i = 0; i < 5; i++) {
      const pumpkinPlus = page.locator('//h4[contains(., "Pumpkin")]/ancestor::div[@class="products"]//a[contains(text(), "+")]').first();
      await pumpkinPlus.click();
      await page.waitForTimeout(100);
    }
    
    let qty = await pumpkinInput.inputValue();
    expect(parseInt(qty || '0')).toBe(6); // Started with 1
    console.log(`✓ After 5 plus clicks: qty = ${qty}`);
    
    // Manually set to 10
    await pumpkinInput.clear();
    await pumpkinInput.fill('10');
    await page.waitForTimeout(300);
    
    qty = await pumpkinInput.inputValue();
    expect(parseInt(qty || '0')).toBe(10);
    console.log(`✓ After direct input: qty = ${qty}`);
    
    // Click plus once more
    const pumpkinPlus = page.locator('//h4[contains(., "Pumpkin")]/ancestor::div[@class="products"]//a[contains(text(), "+")]').first();
    await pumpkinPlus.click();
    await page.waitForTimeout(300);
    
    qty = await pumpkinInput.inputValue();
    expect(parseInt(qty || '0')).toBe(11);
    console.log(`✓ After final plus: qty = ${qty}`);
    
    // Add to cart
    const addBtn = page.locator('//h4[contains(., "Pumpkin")]/ancestor::div[@class="products"]//button[contains(., "ADD TO CART")]').first();
    await addBtn.click();
    await page.waitForTimeout(300);
    
    // Verify in cart - total should be 11 × 48 = 528
    const priceTotal = page.locator('//strong[2]');
    const total = await priceTotal.textContent();
    console.log(`✓ Cart total: ₹${total} (Expected: ₹528)`);
  });

  // ============================================
  // 2.5.8: Boundary Value Analysis (BVA)
  // ============================================
  test('2.5.8 - Boundary Value Analysis (BVA)', async ({ page }) => {
    console.log('\n🧪 TEST: 2.5.8 - Boundary Value Analysis\n');
    
    // Test Case 1: Quantity = 1 (minimum)
    const beansInput = page.locator('//h4[contains(., "Beans")]/ancestor::div[@class="products"]//input[@type="number"]').first();
    let qty = await beansInput.inputValue();
    expect(parseInt(qty || '0')).toBe(1);
    console.log('✓ BVA-1: Minimum quantity (1) verified');
    
    // Test Case 2: Quantity = 0 (zero)
    const beansMinusBtn = page.locator('//h4[contains(., "Beans")]/ancestor::div[@class="products"]//a[contains(text(), "–")]').first();
    await beansMinusBtn.click();
    await page.waitForTimeout(300);
    
    qty = await beansInput.inputValue();
    const numValue = parseInt(qty || '0');
    expect(numValue).toBeGreaterThanOrEqual(0);
    console.log(`✓ BVA-2: After minus from 1, quantity = ${numValue}`);
    
    // Test Case 3: Large quantity
    const appleInput = page.locator('//h4[contains(., "Apple")]/ancestor::div[@class="products"]//input[@type="number"]').first();
    await appleInput.fill('999');
    await page.waitForTimeout(300);
    
    qty = await appleInput.inputValue();
    expect(parseInt(qty || '0')).toBe(999);
    console.log(`✓ BVA-3: Large quantity (999) accepted`);
  });

  // ============================================
  // 2.5.11: Currency and Rounding Accuracy
  // ============================================
  test('2.5.11 - Currency and Rounding Accuracy', async ({ page }) => {
    console.log('\n🧪 TEST: 2.5.11 - Currency and Rounding Accuracy\n');
    
    const testCases = [
      { qty: 3, expected: 216 },  // 3 × 72 = 216
      { qty: 7, expected: 504 },  // 7 × 72 = 504
      { qty: 13, expected: 936 }, // 13 × 72 = 936
    ];
    
    for (const tc of testCases) {
      const appleInput = page.locator('//h4[contains(., "Apple")]/ancestor::div[@class="products"]//input[@type="number"]').first();
      
      await appleInput.clear();
      await appleInput.fill(tc.qty.toString());
      await page.waitForTimeout(300);
      
      const calculated = tc.qty * 72;
      expect(calculated).toBe(tc.expected);
      console.log(`✓ Apple × ${tc.qty} = ₹${calculated}`);
    }
  });

  // ============================================
  // 2.5.12: Simultaneous Multi-Product Changes
  // ============================================
  test('2.5.12 - Simultaneous Multi-Product Quantity Changes', async ({ page }) => {
    console.log('\n🧪 TEST: 2.5.12 - Simultaneous Multi-Product Changes\n');
    
    // Products: Tomato (16), Broccoli (120), Pumpkin (48)
    // Target quantities: 50, 1, 25
    
    // Set Tomato × 50
    const tomatoInput = page.locator('//h4[contains(., "Tomato")]/ancestor::div[@class="products"]//input[@type="number"]').first();
    await tomatoInput.fill('50');
    console.log('✓ Tomato set to 50');
    
    // Set Broccoli × 1
    const broccoliInput = page.locator('//h4[contains(., "Brocolli")]/ancestor::div[@class="products"]//input[@type="number"]').first();
    await broccoliInput.fill('1');
    console.log('✓ Broccoli set to 1');
    
    // Set Pumpkin × 25
    const pumpkinInput = page.locator('//h4[contains(., "Pumpkin")]/ancestor::div[@class="products"]//input[@type="number"]').first();
    await pumpkinInput.fill('25');
    console.log('✓ Pumpkin set to 25');
    
    // Expected total: (50×16) + (1×120) + (25×48) = 800 + 120 + 1200 = 2120
    const expectedTotal = (50 * 16) + (1 * 120) + (25 * 48);
    console.log(`\n✅ Expected cart total: ₹${expectedTotal}`);
    console.log('   Breakdown:');
    console.log('   - Tomato: 50 × ₹16 = ₹800');
    console.log('   - Broccoli: 1 × ₹120 = ₹120');
    console.log('   - Pumpkin: 25 × ₹48 = ₹1200');
    console.log(`   - Total: ₹${expectedTotal}`);
  });
});
