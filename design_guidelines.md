# Treasury Calculator - Design Guidelines

## Design Approach

**Selected Approach:** Reference-Based (Premium Fintech)

**Justification:** This is a fintech application requiring trust, clarity, and modern sophistication. Drawing inspiration from **Stripe, Revolut, and Apple** ensures the interface balances data-heavy financial information with approachable, premium aesthetics.

**Core Principles:**
- **Trust through clarity:** Clean information hierarchy and generous spacing
- **Premium feel:** Glassmorphism, subtle animations, and refined details
- **Data confidence:** Charts and metrics prominently displayed with visual polish

---

## Typography

**Font Stack:** Inter or SF Pro Display (via Google Fonts CDN)

**Hierarchy:**
- **Hero/Page Titles:** 3xl to 4xl, font-weight 700, tracking tight
- **Section Headers:** 2xl, font-weight 600
- **Card Titles:** xl, font-weight 600
- **Metrics/Numbers:** 2xl to 3xl, font-weight 700, tabular numerals
- **Body Text:** base, font-weight 400-500
- **Captions/Labels:** sm, font-weight 500, uppercase tracking-wide for labels

---

## Layout System

**Spacing Units:** Use Tailwind units of **4, 6, 8, 12, 16, 20, 24** for consistent rhythm
- Component padding: `p-6` to `p-8`
- Card gaps: `gap-6`
- Section spacing: `space-y-8` to `space-y-12`
- Page margins: `px-6 lg:px-12`

**Grid Structure:**
- Dashboard cards: 2-3 column grid on desktop (`grid-cols-1 lg:grid-cols-3`)
- Admin tables: Full-width with internal column definitions
- Forms: Single column, max-width of `max-w-md`

---

## Component Library

### Navigation
**Floating Sidebar:**
- Glass panel with backdrop blur
- Large rounded corners (`rounded-2xl`)
- Soft shadow (`shadow-xl`)
- Icon + text navigation items
- Active state with subtle glow accent
- Collapsed state on mobile (hamburger menu)

**Topbar:**
- Horizontal glass bar
- User avatar + dropdown on right
- Theme toggle button (sun/moon icon)
- Breadcrumb navigation on left

### Cards & Panels
**Glassmorphism Treatment:**
- Semi-transparent white/dark background
- Backdrop filter blur (`backdrop-blur-xl`)
- Subtle border with opacity
- Large rounded corners (`rounded-3xl`)
- Layered shadow system (multiple shadows for depth)

**Dashboard Metric Cards:**
- Large prominent number (3xl font)
- Label above in small caps
- Trend indicator (arrow + percentage)
- Micro-animation on hover (subtle lift)

### Data Display
**Tables:**
- Glass container
- Striped rows with subtle opacity differences
- Hover state with slight highlight
- Sticky header on scroll
- Action buttons (edit/delete icons) on row end

**Charts:**
- Recharts integration
- Gradient fills beneath line charts
- Animated entry transitions
- Glass tooltip on hover
- Grid lines with low opacity

### Forms & Inputs
**Input Fields:**
- Glass background with border
- Focused state: increased border opacity + subtle glow
- Labels floating above or inline
- Error states with red accent + shake animation

**Buttons:**
- Primary: Gradient background with subtle animation
- Secondary: Glass with border
- Hover: Slight scale increase + enhanced glow
- Rounded (`rounded-xl`)

### Modals
**Animation:** Framer Motion scale + fade entrance
**Structure:**
- Centered overlay with backdrop blur
- Glass modal panel (`rounded-3xl`)
- Header with title + close icon
- Content area with `p-8`
- Footer with action buttons aligned right

### Feedback
**Toast Notifications:**
- Slide in from top-right
- Glass panel with status icon
- Auto-dismiss after 4s
- Success/Error/Info color accents on left border

**Loading States:**
- Skeleton loaders with shimmer gradient animation
- Pulse effect on metric cards
- Spinner for button loading states

---

## Page-Specific Layouts

### Login/Register Pages
- Full-screen gradient background (animated subtle shift)
- Centered glass card (`max-w-md`)
- Form fields stacked vertically with `space-y-6`
- Logo at top
- Large title + subtitle
- Primary CTA button full-width
- Link to alternate page at bottom

### User Dashboard
**Layout:** 3-column grid at top, full-width sections below
- **Row 1:** Current Balance + Interest Earned Today + Quick Action cards
- **Row 2:** Daily Interest Chart (2 columns) + Monthly Progress Radial (1 column)
- **Row 3:** Recent Transactions table (full-width)

### Admin Dashboard
- **Top:** 4 summary metric cards (grid-cols-4)
- **Middle:** User accounts table with search bar above
- **Right:** Floating action button (+ Add Account) with gradient
- **Modal:** Slide-in from right for add/edit account form

### Reports Page
- **Tab Navigation:** Pills style with glass background
- **Filters Row:** Date range picker + export buttons
- **Content:** Chart above, data table below
- **Export buttons:** Icon + text, glass style

---

## Animation Strategy

**Minimal & Purposeful:**
- Page transitions: 300ms fade
- Modal entry: 200ms scale from 0.95
- Card hovers: Subtle 2px lift + shadow increase
- Chart data: 800ms animated entry on mount
- No continuous animations (except gradient shift on auth pages)

---

## Responsive Behavior

**Breakpoints:**
- Mobile: Single column, collapsed sidebar (drawer)
- Tablet: 2-column grids, expanded sidebar
- Desktop: 3-4 column grids, floating sidebar

**Mobile Adaptations:**
- Bottom navigation bar replaces sidebar
- Cards stack vertically
- Tables scroll horizontally
- Modals slide from bottom (full-screen on small devices)

---

## Images

**Hero Images:** Not applicable (fintech dashboards focus on data/metrics)

**Icons:** Use **Lucide React** icon library
- Navigation icons at 20-24px
- Metric card icons at 32-40px (with gradient or single accent)
- Table action icons at 16-18px

**Illustrations:** Optional decorative elements in empty states (simple line art style)

---

## Email Templates

**Structure:**
- Max-width 600px, centered
- Header with gradient banner
- White content area with subtle border
- Footer with small text + links

**Account Created Email:**
- Welcome headline (2xl, bold)
- Username + temporary password in highlighted box
- CTA button to login

**Monthly Interest Email:**
- Interest amount (large, prominent)
- Breakdown table (interest, tax, net)
- New balance display
- View details CTA