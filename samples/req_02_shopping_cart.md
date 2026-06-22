# Requirement 02: Shopping Cart & Discount Calculations

## User Story
As an online shopper, I want my shopping cart to accurately calculate subtotals, tax rates, shipping options, and promotional discounts in real time, so that I can see the exact breakdown of my total cost before initiating payment.

## Functional Specifications
1. **Subtotal Calculation**:
   - The subtotal must equal the sum of `price * quantity` for all line items.
   - Modifying item quantity (via standard increment/decrement or direct entry) must update calculations instantly.
   - If an item quantity reaches 0, it must be removed from the cart.
2. **Promotional Discounts**:
   - Applying code "WINTER20" gives a 20% discount on the cart subtotal.
   - Applying code "FREESHIP50" applies free standard shipping if the subtotal (after other discounts) is greater than or equal to $50. Otherwise, standard shipping is flat $5.99.
   - Only one percentage-based discount can be applied per checkout session.
3. **Tax & Shipping Rates**:
   - Sales tax is calculated based on the user's selected US shipping state (e.g., California 8.25%, New York 8.875%, Texas 6.25%). States not explicitly listed default to a standard 5% tax.
   - Subtotal must be calculated, discounts applied, shipping cost added, and tax applied to the subtotal (excluding shipping) to compute the final Order Total.
