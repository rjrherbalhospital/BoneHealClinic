# Design Guidelines: Bone Setting Hospital Website

## Design Approach
**Reference-Based Approach** drawing inspiration from modern healthcare websites (Mayo Clinic, Cleveland Clinic) adapted for a specialized bone setting facility. The design prioritizes trust, professionalism, and accessibility while maintaining warmth through strategic use of the secondary color.

## Core Design Elements

### A. Color Palette

**Primary Colors:**
- Brand Red: `0 100% 40%` (#cc0000) - Headers, primary CTAs, critical information
- Accent Gold: `38 98% 54%` (#fdad14) - Highlights, hover states, secondary elements
- Trust Blue (Supporting): `210 15% 25%` - Professional text, supporting elements

**Neutrals:**
- Background: `0 0% 98%` - Primary background
- Surface: `0 0% 100%` - Cards and elevated components
- Text Primary: `0 0% 15%` - Main content
- Text Secondary: `0 0% 45%` - Supporting text

**Dark Mode** (if needed):
- Background: `0 0% 10%`
- Surface: `0 0% 15%`
- Text Primary: `0 0% 90%`

### B. Typography

**Font Families:**
- Headings: Inter (700, 600) - Clean, professional, highly legible
- Body: Inter (400, 500) - Consistent font family for cohesion
- Accents: Inter (500) - Medium weight for emphasis

**Type Scale:**
- Hero Heading: text-5xl md:text-6xl lg:text-7xl (bold)
- Section Heading: text-3xl md:text-4xl (semibold)
- Subsection: text-2xl md:text-3xl (semibold)
- Body Large: text-lg (regular)
- Body: text-base (regular)
- Small: text-sm (medium)

### C. Layout System

**Spacing Primitives:** Use Tailwind units of **2, 4, 6, 8, 12, 16, 20, 24** for consistent rhythm
- Component padding: p-6 to p-8
- Section spacing: py-16 md:py-24 lg:py-32
- Card gaps: gap-6 to gap-8
- Content margins: mx-4 md:mx-8

**Container Strategy:**
- Max width: max-w-7xl for main content
- Narrow content: max-w-4xl for text-heavy sections
- Full bleed: w-full for hero and feature sections

### D. Component Library

**Navigation:**
- Fixed header with blur background on scroll
- Logo left, navigation center/right
- Primary red CTA button in nav ("Book Appointment")
- Mobile: Hamburger menu with smooth slide-in drawer

**Hero Section:**
- Large background image: Professional medical facility or caring doctor-patient interaction
- Overlay gradient: from-black/60 to-black/30
- Centered or left-aligned content
- H1 headline with hero CTA buttons (primary red, secondary outline with backdrop-blur)
- Trust indicators below hero (e.g., "25+ Years Experience", "Board Certified Specialists")

**Service Cards:**
- 3-column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- White background with subtle shadow (shadow-md hover:shadow-lg)
- Medical icon at top (50-60px, red color)
- Service title (text-xl, semibold)
- Brief description (text-gray-600)
- "Learn More" link in gold

**Testimonials:**
- 2-column grid with patient quotes
- Profile image (rounded-full, 60px)
- Star rating (gold stars)
- Quote text (text-lg, italic)
- Patient name and condition treated

**Contact Form:**
- 2-column layout: Form left, Info + Map right
- Input fields: Clean borders, focus:ring-red-500
- Large textarea for message
- Red submit button (px-8 py-4)
- Hospital info card with phone, address, hours

**FAQ Section:**
- Accordion pattern with smooth expansion
- Question in semibold (text-lg)
- Answer revealed with rotate icon indicator
- Alternating subtle background colors

### E. Visual Elements

**Icons:**
- Use Heroicons via CDN (medical, phone, location, clock, checkmark)
- Size: 20-24px for inline, 48-60px for feature cards
- Color: Red for primary actions, gray for neutral
- <!-- CUSTOM MEDICAL ICONS: bone fracture, joint repair, physical therapy -->

**Images:**
- Hero: Full-width professional medical facility exterior or compassionate care scene (1920x800px minimum)
- Services: Icons only (not photos) for consistency
- Testimonials: Headshots (200x200px, rounded)
- About: Team photo or facility interior (optional section)

**Buttons:**
- Primary: Red background, white text, rounded-lg, px-6 py-3
- Secondary: Gold background, white text, same dimensions
- Outline: border-2 border-white text-white backdrop-blur-sm (for hero)
- Hover: Scale slightly (hover:scale-105 transition-transform)

**Cards:**
- Rounded corners: rounded-xl
- Shadow: shadow-md default, shadow-xl on hover
- Padding: p-6 to p-8
- Border: Optional subtle border (border border-gray-100)

### F. Page-Specific Guidelines

**Homepage Sections (in order):**
1. Hero with image, headline, dual CTAs
2. Trust bar (certifications, years, patients served) - single row, 4 icons
3. Services overview (3 cards highlighting key services)
4. Why Choose Us (2-column: left image, right bullet points with icons)
5. Testimonials (2-3 patient stories)
6. CTA section ("Ready to Start Your Recovery?")

**Services Page:**
- Hero banner (shorter, text-focused)
- Services grid (6-9 services, 3 columns)
- Treatment process timeline (4 steps, horizontal on desktop)
- FAQ accordion (8-10 questions)

**Contact Page:**
- Brief intro text
- 2-column: Form + Info/Map
- Office hours table
- Emergency contact notice (red background banner)

### G. Interactions

**Animations:** Minimal, purposeful only
- Scroll fade-in for sections (opacity + translateY)
- Hover lift on cards (translateY -2px)
- Button scale on hover (scale-105)
- Smooth page transitions

**Accessibility:**
- Focus states: Clear red ring (ring-2 ring-red-500)
- ARIA labels on all interactive elements
- Minimum contrast ratio 4.5:1
- Keyboard navigation support

## Key Design Principles

1. **Trust First:** Professional photography, clear credentials, patient testimonials prominently featured
2. **Clarity:** Simple navigation, clear CTAs, no clutter
3. **Warmth:** Balance medical professionalism with gold accents and caring imagery
4. **Action-Oriented:** Multiple "Book Appointment" CTAs throughout
5. **Mobile-First:** All layouts stack gracefully on mobile devices