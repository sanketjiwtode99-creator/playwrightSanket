# GreenKart (Rahul Shetty Academy) Test Plan

## Application
https://rahulshettyacademy.com/seleniumPractise/#/

## Overview
Comprehensive test plan for the GreenKart e-commerce web app. Covers search and filtering, cart operations, checkout, promo codes, edge cases, error handling, performance, security, and responsive design validation. Includes detailed preconditions, assertions, and data-driven scenarios.

## Test Objectives
- Validate product search, filtering, and listing accuracy
- Confirm cart operations (add, update, remove) with price calculations
- Verify checkout summary and payment flow readiness
- Validate promo code logic, error handling, and discount calculations
- Ensure responsive design across viewports (mobile, tablet, desktop)
- Validate input validation, XSS prevention, and data security
- Confirm performance and load-time requirements
- Verify accessibility and visual regression scenarios

## Test Scope
**Included:**
- Product search and filtering with edge cases
- Add to cart, quantity management, and removal with boundary testing
- Checkout summary validation and pricing accuracy
- Promo code application, error codes, and edge case handling
- Responsive design (320px, 768px, 1024px, 1920px viewports)
- Security and input validation tests
- Performance and load time monitoring
- Visual regression and screenshot comparison
- Empty cart, out-of-stock, and error state handling

**Excluded:**
- User login/registration flows
- Actual payment gateway integration
- Backend API testing
- Third-party integrations

---

## Suites and Test Cases

### Suite 1: Search and Product Listing

#### 1.1 Search filters product list
**Preconditions:**
- Home page is loaded successfully

**Test Steps:**
1. Verify all 30+ products are visible on the home page
2. Enter partial product name (e.g., "Tom") in the search field
3. Wait for dynamic filtering to complete
4. Verify only matching products appear (e.g., "Tomato")
5. Verify non-matching products are hidden
6. Clear the search field completely
7. Verify all products reappear

**Expected Results:**
- Initial page load shows full product list within 3 seconds
- Search filters products in real-time (< 500ms response)
- Case-insensitive search works (e.g., "tom" = "TOM" = "Tomato")
- Clear search restores all products
- No duplicate products in results

**Assertions:**
- Product count changes from 30+ to filtered count
- Product names contain search term
- All matching products are visible
- No hidden or truncated products

---

#### 1.2 Search edge cases and special characters
**Preconditions:**
- Home page is loaded

**Test Steps:**
1. Search for single character (e.g., "B")
2. Search with numbers (e.g., "1")
3. Search with special characters (e.g., "@#$%")
4. Search with leading/trailing spaces (e.g., " Tomato ")
5. Search with mixed case (e.g., "ToMaTo")

**Expected Results:**
- Single character returns matching products (Broccoli, Beetroot, Banana, Beans, Brinjal)
- Numbers return no results or expected matches
- Special characters return no results
- Leading/trailing spaces are trimmed before search
- Case-insensitive matching works correctly

---

#### 1.3 Verify product details display and add button visibility
**Preconditions:**
- Home page is loaded with product cards visible

**Test Steps:**
1. Inspect first 5 product cards
2. Verify each card contains: product image, name, price, quantity control, Add to Cart button
3. Verify product image loads without broken links
4. Verify price displays with rupee symbol (₹)
5. Hover over product card (if applicable) and check for tooltips or overlay effects

**Expected Results:**
- All required fields are visible and properly formatted
- Product images load correctly (no 404 errors)
- Price is displayed as numeric with currency symbol
- Add to Cart button is clickable and enabled
- No layout shift or text overflow

**Assertions:**
- Product name length is < 50 characters and fully visible
- Price format matches "₹ XXX" pattern
- Image alt text matches product name
- Button text clearly says "ADD TO CART"

---

### Suite 2: Cart and Quantity Management

#### 2.1 Add single product to cart
**Preconditions:**
- Home page is loaded
- Cart is empty

**Test Steps:**
1. Identify and click Add to Cart for "Tomato" (₹16)
2. Observe cart icon updates
3. Click cart icon or navigate to cart
4. Verify product appears in cart

**Expected Results:**
- Cart count increments from 0 to 1
- Product appears in cart with correct name and price
- Cart total shows ₹16

**Assertions:**
- Cart badge shows "1"
- Product price matches original listing price
- Cart total equals product price

---

#### 2.2 Add multiple different products to cart
**Preconditions:**
- Home page is loaded
- Cart is empty

**Test Steps:**
1. Add "Tomato" (₹16) to cart
2. Add "Broccoli" (₹120) to cart
3. Add "Pumpkin" (₹48) to cart
4. Verify cart count is 3
5. Open cart and verify all products are listed

**Expected Results:**
- Cart count correctly increments to 3
- All three products appear in cart
- Each product shows quantity 1
- Cart total = 16 + 120 + 48 = ₹184

**Assertions:**
- Total price calculation is accurate
- No duplicate entries for the same product
- Product order in cart is consistent

---

#### 2.3 Increase product quantity using plus button
**Preconditions:**
- Cart contains 1x Tomato (₹16)

**Test Steps:**
1. Click plus button next to Tomato in cart
2. Verify quantity changes from 1 to 2
3. Verify cart total updates to ₹32
4. Click plus button again
5. Verify quantity is now 3 and total is ₹48

**Expected Results:**
- Quantity increments by 1 with each click
- Cart subtotal updates correctly (price × quantity)
- Cart total reflects new subtotal
- Plus button remains enabled

**Assertions:**
- Quantity = 3, Individual price = ₹16, Line total = ₹48
- Cart total updates within 1 second

---

#### 2.4 Decrease product quantity using minus button
**Preconditions:**
- Cart contains 3x Tomato (₹48 total)

**Test Steps:**
1. Click minus button next to Tomato
2. Verify quantity changes from 3 to 2
3. Verify cart total updates to ₹32
4. Click minus button again
5. Verify quantity is 1 and total is ₹16

**Expected Results:**
- Quantity decrements by 1 with each click
- Cart total recalculates correctly
- Minus button is disabled or product is removed when quantity reaches 0

**Assertions:**
- Quantity never goes below 0
- Cart total is accurate after each decrement

---

#### 2.5 Boundary testing: Maximum and minimum quantities
**Preconditions:**
- Home page is loaded

**Test Steps:**
1. Add product to cart and increase quantity to 10
2. Attempt to increase beyond reasonable limit (e.g., 100)
3. Verify system handles large quantities gracefully
4. Verify total price recalculates correctly at high quantities (Broccoli × 10 = ₹1200)
5. Attempt to enter negative quantity via console/devtools (edge case)

**Expected Results:**
- System accepts reasonable quantities (10+)
- Price calculations remain accurate for large quantities
- No arithmetic overflow or visual truncation
- Negative quantities are not allowed

---

#### 2.6 Remove product from cart
**Preconditions:**
- Cart contains multiple products

**Test Steps:**
1. Click remove/delete button for "Tomato"
2. Verify Tomato is removed from cart
3. Verify cart count decrements
4. Verify cart total updates

**Expected Results:**
- Product is completely removed from cart
- Cart count and total are recalculated
- Remaining products stay in cart unchanged

---

#### 2.7 Edge case: Add same product multiple times
**Preconditions:**
- Cart is empty

**Test Steps:**
1. Add "Broccoli" to cart
2. Add "Broccoli" again
3. Verify quantity increments to 2 (not 2 separate line items)
4. Verify cart total shows ₹240 (not duplicate entries)

**Expected Results:**
- Cart consolidates identical products into single line item with quantity 2
- No duplicate entries created
- Total price is accurate

---

### Suite 3: Checkout Flow

#### 3.1 Proceed to checkout and validate summary
**Preconditions:**
- Cart contains: 1x Tomato (₹16), 1x Broccoli (₹120), 1x Pumpkin (₹48)

**Test Steps:**
1. Navigate to cart
2. Click "Proceed to Checkout" button
3. Verify checkout page loads
4. Verify all line items are displayed

5. Verify individual prices match product listing
6. Verify quantities are correct
7. Verify order subtotal = ₹184
8. Check for any applicable taxes or fees

**Expected Results:**
- Checkout page loads in < 2 seconds
- All cart items are accurately displayed
- Prices match original listing prices
- Subtotal calculation is correct
- Page shows checkout form or payment section

**Assertions:**
- Line item pricing accuracy: Each product price × quantity = line total
- Subtotal = sum of all line items
- No products added or removed during checkout transition

---

#### 3.2 Verify checkout form fields are validated
**Preconditions:**
- User is on checkout page

**Test Steps:**
1. Attempt to proceed without filling any fields
2. Verify error message appears for required fields
3. Enter invalid email format (e.g., "invalid@")
4. Verify email validation error
5. Enter valid data and verify no errors
6. Submit checkout form

**Expected Results:**
- Required fields are enforced
- Email format is validated
- Form cannot be submitted with invalid data
- Helpful error messages guide user

---

#### 3.3 Verify order summary before payment
**Preconditions:**
- All checkout fields are filled correctly

**Test Steps:**
1. Review final order summary
2. Verify all line items and quantities
3. Verify subtotal, any discounts, and final total
4. Confirm payment method is selectable

**Expected Results:**
- Final total matches expected calculation
- All order details are displayed clearly
- User can review before committing

---

### Suite 4: Promo Code and Discount Handling

#### 4.1 Apply valid promo code and verify discount
**Preconditions:**
- Cart contains items with subtotal ₹184
- Known valid promo code exists (e.g., "rahulshettyacademy")

**Test Steps:**
1. Navigate to checkout page
2. Locate promo code input field
3. Enter valid promo code: "rahulshettyacademy"
4. Click "Apply" button
5. Verify discount is applied to total
6. Verify success message is displayed

**Expected Results:**
- Discount is calculated based on promo code rules
- Order total decreases by discount amount
- Success confirmation message appears
- Promo code field shows applied code (disabled for re-entry)

**Assertions:**
- New total = Subtotal - Discount amount
- Discount percentage or fixed amount is shown
- Promo code field shows feedback (e.g., "Applied" or checkmark icon)

---

#### 4.2 Apply invalid/expired promo code
**Preconditions:**
- User is on checkout page with items

**Test Steps:**
1. Enter invalid promo code: "INVALID123"
2. Click Apply button
3. Verify error message
4. Verify total remains unchanged
5. Enter expired promo code (if applicable)

**Expected Results:**
- Error message appears (e.g., "Invalid Promo Code")
- Order total is not affected
- User can enter another promo code
- Error message is clear and actionable

**Assertions:**
- Total remains equal to subtotal
- Error class or styling is applied to promo field
- User can retry with different code

---

#### 4.3 Promo code edge cases
**Preconditions:**
- User is on checkout page

**Test Steps:**
1. Enter promo code with leading/trailing spaces: " rahulshettyacademy "
2. Enter promo code in lowercase: "rahulshettyacademy"
3. Enter promo code in uppercase: "RAHULSHETTYACADEMY"
4. Enter promo code with special characters: "rahulshetty@cademy"
5. Leave promo field empty and click Apply
6. Enter extremely long promo code (> 100 characters)

**Expected Results:**
- Promo code matching is case-insensitive
- Leading/trailing spaces are trimmed
- Special characters invalidate the code
- Empty/long codes show appropriate errors
- Code validation is robust and clear

---

#### 4.4 Multiple promo codes (if supported)
**Preconditions:**
- Checkout page allows multiple codes

**Test Steps:**
1. Apply first valid promo code
2. Attempt to apply second promo code
3. Verify behavior (stacking, replacement, error, etc.)

**Expected Results:**
- System clearly indicates whether multiple codes are allowed
- Behavior is consistent and expected

---

### Suite 5: UI/UX and Responsive Design

#### 5.1 Verify header and navigation elements
**Preconditions:**
- Home page is loaded

**Test Steps:**
1. Verify green header is displayed with full width
2. Verify logo is visible and clickable
3. Verify "Top Deals" or promotional link is visible
4. Verify search field is in header
5. Verify cart icon with badge is in header
6. Verify all header elements are clickable

**Expected Results:**
- Header is sticky/fixed at top
- All elements are easily accessible
- Logo links back to home page
- Cart icon updates dynamically
- Search field accepts input

---

#### 5.2 Responsive design: Mobile viewport (320px)
**Preconditions:**
- Mobile device or emulated 320px viewport

**Test Steps:**
1. Load home page at 320px width
2. Verify header elements stack or compress appropriately
3. Verify search field is still usable
4. Verify product cards are visible and readable
5. Add product to cart on mobile
6. Verify cart icon is accessible
7. Navigate to checkout on mobile

**Expected Results:**
- Layout is responsive (no horizontal scrolling for main content)
- Text is readable (font size > 12px)
- Touch targets are large enough (> 40px)
- All core functions work on mobile

---

#### 5.3 Responsive design: Tablet viewport (768px)
**Preconditions:**
- Tablet device or emulated 768px viewport

**Test Steps:**
1. Load home page at 768px width
2. Verify 2-3 product cards per row
3. Verify cart operations work smoothly
4. Test search and filtering

**Expected Results:**
- Layout adapts gracefully to tablet width
- Product cards are well-spaced
- All functions are accessible

---

#### 5.4 Responsive design: Desktop viewport (1024px and 1920px)
**Preconditions:**
- Desktop browsers

**Test Steps:**
1. Load at 1024px, verify 3-4 product cards per row
2. Load at 1920px, verify optimal layout
3. Verify no excessive whitespace or cramped layout

**Expected Results:**
- Desktop layout is optimized for screen utilization
- Product cards remain properly sized
- No overflow or truncation

---

#### 5.5 Visual regression: Product card consistency
**Preconditions:**
- Multiple browsers (Chrome, Firefox, Safari if available)

**Test Steps:**
1. Capture screenshots of product cards on each browser
2. Verify fonts, colors, spacing are consistent
3. Verify image quality and alignment
4. Verify button styling matches across browsers

**Expected Results:**
- Product cards look identical across browsers
- No font rendering differences
- Colors match brand specifications

---

#### 5.6 Handle empty cart and checkout
**Preconditions:**
- User navigates to checkout without adding items

**Test Steps:**
1. Go directly to checkout URL (if possible) or via empty cart
2. Verify empty cart message is displayed
3. Verify checkout button is disabled or shows helpful message
4. Verify user can continue shopping

**Expected Results:**
- Clear message: "Your cart is empty"
- Call-to-action to return to shopping
- No errors or broken page

---

### Suite 6: Security and Input Validation

#### 6.1 XSS Prevention: Script injection in search
**Preconditions:**
- Home page is loaded

**Test Steps:**
1. Enter XSS payload in search: `<script>alert('XSS')</script>`
2. Verify no alert appears
3. Enter HTML tag: `<img src=x onerror=alert('XSS')>`
4. Verify page is not compromised

**Expected Results:**
- No alerts or popups
- Input is treated as plain text
- Page renders safely

---

#### 6.2 CSRF and form validation
**Preconditions:**
- User is on checkout page

**Test Steps:**
1. Verify form has CSRF token or protection
2. Attempt form submission with modified data (devtools)
3. Verify form doesn't accept invalid/tampered data

**Expected Results:**
- Form is protected against CSRF attacks
- Data validation is enforced server-side

---

#### 6.3 SQL injection prevention (if applicable)
**Preconditions:**
- Search or checkout form

**Test Steps:**
1. Enter SQL injection payload: `' OR '1'='1`
2. Enter another variant: `"; DROP TABLE products; --`
3. Verify page handles safely without error

**Expected Results:**
- Input is treated as plain text
- No database errors exposed
- No data loss

---

#### 6.4 Price manipulation prevention
**Preconditions:**
- Cart contains items

**Test Steps:**
1. Inspect cart item via devtools
2. Attempt to modify price in DOM/local storage
3. Proceed to checkout
4. Verify price matches original (server-side validation)

**Expected Results:**
- Client-side modifications don't affect actual price
- Server validates pricing on checkout

---

### Suite 7: Performance and Load Time

#### 7.1 Page load performance
**Preconditions:**
- Network throttling: High-speed connection

**Test Steps:**
1. Measure initial page load time (home page)
2. Measure Time to Interactive (TTI)
3. Measure Largest Contentful Paint (LCP)
4. Measure Cumulative Layout Shift (CLS)

**Expected Results:**
- Page load < 3 seconds
- TTI < 5 seconds
- LCP < 4 seconds
- CLS < 0.1

---

#### 7.2 Search performance
**Preconditions:**
- Home page loaded

**Test Steps:**
1. Enter search term
2. Measure filter response time
3. Repeat with multiple searches

**Expected Results:**
- Search filters < 500ms
- Results appear smoothly without lag
- No performance degradation with repeated searches

---

#### 7.3 Cart operations performance
**Preconditions:**
- Home page loaded

**Test Steps:**
1. Measure time to add product to cart
2. Measure time to update quantity
3. Measure checkout page load time

**Expected Results:**
- Add to cart response < 500ms
- Quantity update response < 300ms
- Checkout page loads < 2 seconds

---

#### 7.4 Large cart stress test
**Preconditions:**
- Ability to add items (manual or automated)

**Test Steps:**
1. Add 50+ items to cart (mix of single and multiple quantities)
2. Verify cart page loads without significant slowdown
3. Verify quantity updates still respond quickly
4. Verify checkout doesn't timeout

**Expected Results:**
- Page remains responsive
- No crashes or errors
- Performance degradation is minimal (acceptable)

---

### Suite 8: Edge Cases and Error Handling

#### 8.1 Network interruption: Add to cart
**Preconditions:**
- Home page loaded

**Test Steps:**
1. Throttle network to "Slow 3G"
2. Click Add to Cart
3. Observe loading state
4. Wait for completion or timeout

**Expected Results:**
- Loading indicator appears
- Request completes or times out gracefully
- User is informed of network issue if timeout

---

#### 8.2 Browser back button during checkout
**Preconditions:**
- User is on checkout page

**Test Steps:**
1. Click browser back button
2. Verify cart is preserved
3. Click forward button
4. Verify checkout state is restored (if cached)

**Expected Results:**
- Cart data is not lost
- Navigation is smooth
- No duplicate orders or data loss

---

#### 8.3 Multiple tabs: Cart synchronization
**Preconditions:**
- Two tabs open, both on GreenKart

**Test Steps:**
1. Add item to cart in Tab 1
2. Check cart in Tab 2
3. Add different item in Tab 2
4. Check cart in Tab 1

**Expected Results:**
- Cart updates are reflected across tabs (if real-time sync is supported)
- Or: Each tab maintains independent cart (acceptable behavior)

---

#### 8.4 Session timeout or page refresh during checkout
**Preconditions:**
- User is on checkout page with form partially filled

**Test Steps:**
1. Fill checkout form halfway
2. Refresh page (F5)
3. Verify form data is preserved (if local storage) or cleared safely

**Expected Results:**
- No data loss or errors
- User is not charged or order not duplicated
- Clear guidance on session expiration if applicable

---

### Suite 9: Accessibility and Compliance

#### 9.1 Keyboard navigation
**Preconditions:**
- Home page loaded

**Test Steps:**
1. Use Tab key to navigate through product cards
2. Use Tab to navigate to search field
3. Use Enter to search
4. Use Tab to navigate cart icon and checkout button
5. Verify focus indicators are visible

**Expected Results:**
- All interactive elements are reachable via keyboard
- Focus order is logical
- Focus indicators are clearly visible

---

#### 9.2 Screen reader compatibility
**Preconditions:**
- Screen reader enabled (NVDA, JAWS, or VoiceOver)

**Test Steps:**
1. Navigate home page with screen reader
2. Verify product names are announced
3. Verify prices are announced
4. Verify buttons are announced with roles

**Expected Results:**
- All content is readable with screen reader
- Button roles and labels are clear
- Images have appropriate alt text

---

### Suite 10: Data-Driven Scenarios

#### 10.1 Multiple product combinations checkout
**Test Data:**
| Scenario | Products | Expected Total | Notes |
|----------|----------|-----------------|-------|
| Budget Cart | Tomato × 1, Onion × 1 | ₹32 | Cheapest items |
| Premium Cart | Almonds × 2, Cashews × 2 | ₹1700 | Expensive items |
| Mixed Cart | Broccoli × 3, Pumpkin × 2, Tomato × 5 | ₹586 | Varied prices |
| Single Item | Orange × 1 | ₹75 | Minimum items |

**Test Steps:**
1. For each scenario, add specified products to cart
2. Navigate to checkout
3. Verify total matches expected

**Expected Results:**
- Price calculation is accurate for all scenarios

---

## Testing Approach

### Test Execution Strategy
- **Automated Tests:** Search, Add to Cart, Quantity Management, Checkout, Promo Codes
- **Manual Tests:** Responsive Design, Visual Regression, Accessibility, Edge Cases
- **Performance Tests:** Load testing, Network throttling
- **Security Tests:** Manual injection tests, code review

### Tools & Frameworks
- **Automation:** Playwright (TypeScript)
- **Page Object Model:** Implemented for maintainability
- **Assertions:** Playwright expect() for validations
- **Performance:** Lighthouse, Chrome DevTools
- **Accessibility:** WAVE, Axe Core

### Browser & Device Coverage
- **Browsers:** Chrome, Firefox, Edge, Safari
- **Devices:** Mobile (320px), Tablet (768px), Desktop (1024px, 1920px)
- **OS:** Windows, macOS, iOS, Android
