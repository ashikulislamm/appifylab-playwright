# AppifyLab QA Assessment
## Manual Test Cases and Results

**Application:** [SauceDemo](https://www.saucedemo.com/)  
**Browser:** Chrome (Latest)  

### Test Cases

| TC ID | Test Scenario | Preconditions | Test Steps | Test Data | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-001** | Verify successful login with valid credentials | User is on the login page | 1. Enter username `standard_user`.<br>2. Enter password `secret_sauce`.<br>3. Click Login. | Username: `standard_user`<br>Password: `secret_sauce` | The user is successfully logged in and redirected to the Products (Inventory) page. | The user was redirected to the Products (Inventory) page successfully. | ✅ Pass |
| **TC-002** | Verify user can dynamically add the product priced $15.99 to the cart | User is logged in | 1. Scan the product list.<br>2. Locate the product priced $15.99.<br>3. Click Add to cart. | Price = `$15.99` | The product priced $15.99 is added to the cart and the button changes to Remove. | Product priced $15.99 was added successfully and the button changed to Remove. | ✅ Pass |
| **TC-003** | Verify cart badge updates after adding one product | Product priced $15.99 has been added to the cart | 1. Observe the shopping cart badge. | N/A | Cart badge displays 1. | Cart badge displayed 1. | ✅ Pass |
| **TC-004** | Verify cart contains the selected product with the correct price | One product has been added to the cart | 1. Click the cart icon.<br>2. Verify the product count and price. | Price = `$15.99` | The cart contains exactly one product with a price of $15.99. | The cart contained one product with the correct price of $15.99. | ✅ Pass |
| **TC-005** | Verify successful checkout with valid customer information | User is on the Cart page | 1. Click Checkout.<br>2. Enter valid First Name, Last Name and Postal Code.<br>3. Click Continue.<br>4. Click Finish. | First Name: `John`<br>Last Name: `Doe`<br>Postal Code: `1207` | Checkout completes successfully and "Thank you for your order!" is displayed. | Checkout completed successfully and the confirmation message was displayed. | ✅ Pass |
| **TC-006** | Verify checkout overview displays correct order information | User is on the Checkout Overview page | 1. Review the order summary.<br>2. Verify product details, quantity, subtotal, tax and total. | N/A | Order summary displays correct product information and pricing. | Product details, subtotal, tax and total were displayed correctly. | ✅ Pass |
| **TC-007** | Verify validation when First Name is left empty | User is on the Checkout Information page | 1. Leave First Name empty.<br>2. Enter valid Last Name.<br>3. Enter valid Postal Code.<br>4. Click Continue. | First Name: *Empty*<br>Last Name: `Doe`<br>Postal Code: `1207` | Error message "Error: First Name is required" is displayed and checkout is blocked. | Error message displayed correctly and checkout was blocked. | ✅ Pass |
| **TC-008** | Verify validation when Last Name is left empty | User is on the Checkout Information page | 1. Enter valid First Name.<br>2. Leave Last Name empty.<br>3. Enter valid Postal Code.<br>4. Click Continue. | First Name: `John`<br>Last Name: *Empty*<br>Postal Code: `1207` | Error message "Error: Last Name is required" is displayed and checkout is blocked. | Error message displayed correctly and checkout was blocked. | ✅ Pass |
| **TC-009** | Verify validation when Postal Code is left empty | User is on the Checkout Information page | 1. Enter valid First Name.<br>2. Enter valid Last Name.<br>3. Leave the Postal Code empty.<br>4. Click Continue. | First Name: `John`<br>Last Name: `Doe`<br>Postal Code: *Empty* | Error message "Error: Postal Code is required" is displayed and checkout is blocked. | Error message displayed correctly and checkout was blocked. | ✅ Pass |
| **TC-010** | Verify validation when all checkout fields are left empty | User is on the Checkout Information page | 1. Leave all fields empty.<br>2. Click Continue. | *All fields empty* | Checkout is blocked and the appropriate validation message is displayed. | Validation message "Error: First Name is required" was displayed and checkout was blocked. | ✅ Pass |
| **TC-011** | Verify checkout does not accept numeric values in the First Name field | User is on the Checkout Information page | 1. Enter 12345 as First Name.<br>2. Enter a valid Last Name.<br>3. Enter a valid Postal Code.<br>4. Click Continue. | First Name: `12345`<br>Last Name: `Doe`<br>Postal Code: `1207` | The system should reject numeric values in the First Name field and display a validation message. | The system accepted numeric values as valid input instead of rejecting them. | ❌ Fail |
| **TC-012** | Verify checkout does not accept special characters in the First Name field | User is on the Checkout Information page | 1. Enter @#$%^ as First Name.<br>2. Enter a valid Last Name.<br>3. Enter a valid Postal Code.<br>4. Click Continue. | First Name: `@#$%^`<br>Last Name: `Doe`<br>Postal Code: `1207` | The system should reject special characters in the First Name field and display a validation message. | The system accepted special characters as valid input instead of rejecting them. | ❌ Fail |
| **TC-013** | Verify checkout does not accept alphabetic characters in the Postal Code field | User is on the Checkout Information page | 1. Enter valid First Name.<br>2. Enter valid Last Name.<br>3. Enter ABCDEF as Postal Code.<br>4. Click Continue. | First Name: `John`<br>Last Name: `Doe`<br>Postal Code: `ABCDEF` | The system should reject alphabetic characters in the Postal Code field and display a validation message. | The system accepted alphabetic characters in the Postal Code field instead of restricting to numbers. | ⏸️ Hold |
| **TC-014** | Verify maximum character limit for the First Name field | User is on the Checkout Information page | 1. Enter a First Name containing more than 300 characters.<br>2. Enter valid Last Name.<br>3. Enter valid Postal Code.<br>4. Click Continue. | First Name: *300+ characters*<br>Last Name: `Doe`<br>Postal Code: `1207` | The system should restrict excessive input length or display a validation message. | The system accepted long name input exceeding the character limit. | ❌ Fail |
| **TC-015** | Verify checkout does not accept whitespace-only input | User is on the Checkout Information page | 1. Enter only spaces in all three fields.<br>2. Click Continue. | First Name: `" "`<br>Last Name: `" "`<br>Postal Code: `" "` | The system should treat whitespace-only values as empty and prevent checkout. | The system accepted whitespace-only values as valid input instead of preventing checkout. | ❌ Fail |

---

### Bug Report

| Bug ID | Bug Title | Module | Severity | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **BUG-001** | Product thumbnail image does not match the product details image. | Inventory Page / Product Details | Medium | High |
| **BUG-002** | Product title and price are inconsistent between the Inventory page and Product Details page. | Inventory Page / Product Details | High | High |
| **BUG-003** | "Add to Cart" button is not functioning for some products. | Cart | High | Critical |
| **BUG-004** | Checkout form does not accept input in the Last Name field. | Checkout | Critical | Critical |
| **BUG-005** | Product sorting/filter functionality is not working. | Product Filter | Medium | Medium |
| **BUG-006** | Invalid product price displayed as "$√-1". | Product Details | High | High |
