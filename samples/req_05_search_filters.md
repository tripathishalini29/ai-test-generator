# Requirement 05: Product Catalog Search & Filters

## Scope
Implement a search input and sidebar filter controls on the `/products` page. Users should be able to refine thousands of products by text search terms, categories, price range, and minimum rating criteria.

## Functional Requirements
1. **Fuzzy Search Input**:
   - The search input must filter products fuzzy-matching title, tags, or brand.
   - Triggers search automatically after a 300ms debounce interval as the user types, or immediately upon pressing the Enter key.
2. **Multi-Select Filters & Sliders**:
   - Categories filter (checkboxes): selecting one or more categories displays products that belong to any of the checked categories.
   - Price Range (dual-range slider): min price $1, max price $10,000. Selecting range filters items.
   - Ratings (radio buttons): filters catalog by minimum average review score (e.g., "4 stars and up").
3. **Empty States**:
   - If no products match the combined filter options, render a clean card stating: "No products matched your filters. [Reset Filters]". Clicking the link resets all filters and search fields to defaults.
   - Active filters must be encoded as query parameters in the browser URL for bookmarking support.
