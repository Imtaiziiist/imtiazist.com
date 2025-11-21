# Design Guidelines: AI & Software Services Startup Website

## Design Approach
**Selected Approach:** Design System with Tech Industry Reference

Drawing inspiration from modern tech companies like Linear, Vercel, and Stripe to create a professional, trustworthy presence for your AI and software services startup. The design emphasizes clarity, credibility, and modern technical sophistication.

## Typography System
- **Primary Font:** Inter or DM Sans (Google Fonts)
- **Heading Scale:** 
  - Hero: text-5xl lg:text-6xl font-bold
  - Section Headers: text-3xl lg:text-4xl font-bold
  - Subsection: text-2xl font-semibold
  - Card Titles: text-xl font-semibold
- **Body Text:** text-base lg:text-lg with text-gray-600
- **Line Height:** Generous leading (leading-relaxed for body, leading-tight for headlines)

## Layout System
**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16, 20, and 32 for consistent rhythm
- Section padding: py-16 lg:py-24
- Container: max-w-7xl mx-auto px-6 lg:px-8
- Card spacing: gap-8 lg:gap-12
- Content max-width for readability: max-w-3xl

## Page-Specific Design

### Home Page
**Hero Section (80vh):**
- Full-width impactful background image showing modern technology/AI workspace
- Centered content overlay with blurred button backgrounds
- Headline + subheadline + dual CTA buttons (primary + secondary)
- Trust indicator below CTAs: "Trusted by [X] companies" with small logos

**Company Overview (3-column grid):**
- Grid layout: grid-cols-1 md:grid-cols-3 gap-8
- Icon + title + description cards
- Focus on: Innovation, Expertise, Results

**Services Preview:**
- 2-column layout showcasing key services with imagery
- Each service: Image + title + brief description + "Learn More" link

**CTA Section:**
- Full-width with gradient background treatment
- Single focused message + prominent button

### Services Page
**Header:**
- Clean title + descriptive paragraph
- Breadcrumb navigation

**Service Grid:**
- 2-column responsive grid (grid-cols-1 lg:grid-cols-2)
- Each service card: Icon/illustration + title + detailed description + feature list + CTA
- 4-6 core services including: AI Solutions, Custom Software Development, Cloud Integration, Consulting

**Process Section:**
- Horizontal timeline/steps layout
- 4 steps: Discovery → Design → Development → Deployment

### About Page
**Company Story:**
- Split layout: Text content (60%) + team photo/office image (40%)
- Mission statement in larger, prominent text
- Company values in icon + text cards (3-column grid)

**Team Section:**
- Grid of team member cards with photos
- Name + role + brief bio
- Optional social links

**Stats Section:**
- 4-column grid with key metrics
- Years in business, projects completed, happy clients, team size

### Contact Page
**Two-Column Layout:**
- Left (60%): Contact form with fields for name, email, service interest (dropdown), message
- Right (40%): Company details including address, email, phone, business hours

**Additional Elements:**
- Office location image or map embed
- Social media links
- Response time indicator: "We typically respond within 24 hours"

## Component Library

**Navigation:**
- Sticky header with logo + horizontal menu + CTA button
- Mobile: Hamburger menu with slide-out panel
- Active page indicator with underline or color change

**Buttons:**
- Primary: Solid with hover lift effect
- Secondary: Outlined with hover fill
- Sizes: px-6 py-3 for standard, px-8 py-4 for hero CTAs
- Rounded corners: rounded-lg

**Cards:**
- Clean borders or subtle shadows (shadow-lg)
- Padding: p-6 lg:p-8
- Hover: Gentle lift with shadow enhancement

**Forms:**
- Input fields: Full-width with border, rounded-md, px-4 py-3
- Labels: Block format above inputs, font-medium
- Focus states: Ring with accent color
- Submit button: Full-width on mobile, auto on desktop

**Footer:**
- 4-column grid: Company info, Quick Links, Services, Contact
- Newsletter signup section
- Copyright + social links at bottom

## Images
**Required Images:**
1. **Hero Image (Home):** Modern tech workspace, AI visualization, or abstract technology - full-width, high-quality
2. **Service Illustrations:** 4-6 relevant images for services page
3. **Team Photo:** Professional office or team gathering for About page
4. **Office Location:** Building exterior or workspace for Contact page

All images should convey professionalism, innovation, and modern technology aesthetic.

## Animation Principles
Minimal, purposeful animations only:
- Subtle hover states on cards and buttons
- Smooth scroll behavior
- Page transitions: None or very subtle fade

## Accessibility
- Proper heading hierarchy (h1 → h6)
- Form labels clearly associated with inputs
- Sufficient color contrast ratios
- Focus indicators on all interactive elements
- Semantic HTML throughout