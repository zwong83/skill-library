# Consistent Product Layouts

Read this reference when refining an existing app from screenshots, aligning layouts across pages, or fixing inconsistent card and row sizes. Keep the work within the requested product scope and preserve existing behavior, permissions, and save/error recovery.

## Establish the visual direction

Inspect the actual routes, app shell, shared components, and feature styles before changing geometry. Identify where page widths, gutters, headings, controls, and card dimensions diverge. Read any existing design tokens or design-system documents before introducing replacements.

Extract visual rules from the user's references: density, surface hierarchy, typography, spacing, borders, navigation proportions, and accent usage. Reference screenshots may include browser chrome, presentation backgrounds, or unrelated product features; these are not automatically part of the requested app design. Treat Linear-like compact layouts as a requested style, not a default for every product.

Reject search results that do not fit the product, even if a few colors or style terms seem useful. Follow the skill's bounded retry rule; never persist an unrelated landing-page recommendation as an app design system.

## Define geometry by component family

Use shared tokens or component variants for the dimensions that should agree:

| Family | Shared properties | Legitimate variation |
|---|---|---|
| App shell and peer pages | Sidebar/header dimensions, content origin, gutters, heading scale | Reading/form widths and responsive navigation |
| Cards within one grid or board | Width rules, padding, radius, title/meta/action slots | Explicit content variants or accessibility reflow |
| List rows at the same level | Minimum height, alignment, icon/action sizes | Expanded details or multiline accessible content |
| Summary tiles | Grid tracks, padding, value/label alignment | Responsive stacking |
| Forms and dialogs | Field/control sizes, label spacing, action alignment | Content length and purpose-specific width |

Consistency means matching components with the same role. Do not force an issue card, a registration form, and a project summary into one fixed height. Choose dimensions from the product's density and platform needs; do not copy numeric values from a previous project without justification.

For equal-sized cards, reserve predictable title, metadata, and action slots. Use equal grid tracks and stretch alignment where sufficient. If a bounded card height is appropriate, test long titles, missing metadata, multiple badges, and error states before accepting it. Let forms and reading content grow. Text enlargement and narrow layouts may require cards to grow uniformly or switch layout rather than clip content.

Truncate only where the full content remains reachable through a usable detail view, expansion, or equivalent interaction. A hover-only `title` attribute is not sufficient for keyboard or touch users. Preserve meaningful accessible names without duplicating announcements.

## Implement through shared rules

Centralize common geometry, then inspect feature-level overrides that can defeat it. Include padding, borders, line height, `box-sizing`, wrapping, and nested control sizes when diagnosing an uneven row; changing the parent height alone can hide the cause.

Use deterministic CSS ownership and specificity. Peer selectors with equal specificity can render differently when lazy-loaded styles arrive in a different order. Check direct route loads and client-side navigation, and inspect the production build when bundling or stylesheet order could affect the result.

Compact visual controls must retain suitable hit areas. Use platform-appropriate units and requirements: CSS pixels for web, points for iOS, and dp for Android. Test coarse-pointer behavior with a touch-capable browser context; a narrow viewport alone does not activate all touch media queries.

Keep decorative dividers separate from functional control boundaries. Quiet card borders can be subtle, while boundaries or indicators needed to identify a control or state need sufficient non-text contrast. Measure against the actual adjacent surface. Check focus rings on the first and last items inside rounded or overflow-clipped containers.

## Verify the rendered app

Choose coverage proportional to the change. For a product-wide consistency request, inspect every affected page in its real app shell; isolated component screenshots cannot establish consistent page origins, widths, or navigation proportions.

Compare screenshots at the same viewport, zoom, theme, and data state. Include representative long and short text, empty or missing fields, and relevant loading/error states. Use synthetic fixtures where needed and identify them as sample data; avoid mutating real records merely to prepare screenshots.

Measure observable geometry when equal sizing is an explicit requirement: card/row bounds within each family, shared header origins, grid track widths, and control dimensions. Allow numerical tolerance only for genuine rendering precision, not to conceal reproducible differences caused by padding, borders, or overrides. Visual inspection is still needed for hierarchy, readability, and clipped content.

Check a small phone, an intermediate width, and a desktop viewport appropriate to the app. Distinguish accidental document overflow from intentional scrolling inside a board or data table. Verify keyboard focus remains visible and drag actions retain their keyboard/button alternatives after layout changes.

Viewport reflow does not prove browser zoom or text-enlargement support. Execute those checks when relevant and available, or report them as unverified. Likewise, a mock-backed screenshot does not prove live backend behavior.

Run the appropriate existing build/checks, and capture evidence from the final edited source. Recheck affected views after later styling changes. Avoid adding tests that merely repeat CSS declarations; prefer rendered geometry or interaction checks when they address the reported failure. Report what was checked, what was mocked, and any material verification limits without claiming broader coverage.
