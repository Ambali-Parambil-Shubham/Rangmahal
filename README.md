# Rangmahal by Shantam — Official Website

> **Architecture & Bespoke Interior Design**  
> Premium, responsive, production-ready website for **Rangmahal by Shantam**.

---

## 1. Overview & Brand Direction

This repository houses the official web presence for **Rangmahal by Shantam**, an interior architecture and luxury design atelier.

- **Verified Studio Identity** (Confirmed via [@rangmahalbyshantam](https://www.instagram.com/rangmahalbyshantam/)):
  - **Founder & Creative Director**: Shantam
  - **Official WhatsApp / Phone**: `+91 88743 93902` / `8874393902`
  - **Primary Service Locations**: Prayagraj (Allahabad), Lucknow & Varanasi, Uttar Pradesh, India
  - **Scale & Capacity**: Over 100,000+ sq.ft underway across luxury residences, turnkey apartments, and executive commercial chambers
  - **Official YouTube**: [youtube.com/@rangmahalprayagraj](https://youtube.com/@rangmahalprayagraj)
  - **Official Monogram**: Dark maroon / burgundy circular emblem with gold `RM` monogram
- **Primary Brand Palette**:
  - Primary Burgundy: `#56151D`
  - Deep Burgundy: `#3D0B12` / `#29060B`
  - Warm Beige: `#F3EEDC`
  - Off-White: `#FAF8F1`
  - Dark Text: `#30201F`
  - White: `#FFFFFF`
- **Typography**:
  - Primary Display: *Cinzel* & *Playfair Display* (Editorial luxury serifs)
  - Secondary Body: *Montserrat* & *Plus Jakarta Sans* (Clean, legible sans-serif)

---

## 2. Mandatory Client Requirements Compliance

| # | Client Requirement | Implementation Status | Notes |
|---|---|---|---|
| 1 | Single-page scrolling structure | **Implemented** | Order: Header → Hero → Our Story → Categories → Why Choose Us → Projects → Our Work → Contact & Maps → Footer |
| 2 | Three-line hamburger menu | **Implemented** | Minimalist 3-line hamburger opens luxury slide-out navigation panel with all 7 links |
| 3 | Our Story directly visible | **Implemented** | **Strictly no Read More or Know More buttons**; full introductory narrative visible |
| 4 | Categories represent interior spaces & open dedicated galleries | **Implemented** | Master Bedroom, Living Room, Kitchen & Dining, Wardrobes & Dressing, Bathrooms, Commercial Spaces — each opens an individual gallery view |
| 5 | Why Choose Us dedicated section | **Implemented** | Dedicated section with authentic architectural pillars; no fabricated awards or numbers |
| 6 | Projects categorized by design style | **Implemented** | Categorized strictly by style (Minimalist, Contemporary Luxury, Classic Neoclassical, Scandinavian, Modern Traditional), **never by client names** |
| 7 | Every project has an individual View Project action | **Implemented** | Clicking "View Project" opens a dedicated detail view with specs, narrative, multi-photo gallery & lightbox |
| 8 | Our Work is a separate collective portfolio | **Implemented** | Dedicated section separate from Projects with masonry gallery and lightbox integration |
| 9 | Projects & Our Work NOT merged | **Implemented** | Strictly separated into Sections 04 and 05 |
| 10 | No online store / e-commerce | **Implemented** | Strictly no cart, checkout, payments, or product selling |
| 11 | Contact easily accessible | **Implemented** | Accessible in header, hamburger menu, hero CTA, and dedicated Section 06 |
| 12 | Contact form opens WhatsApp with pre-filled enquiry | **Implemented** | Form validates required fields, formats text, and launches `https://wa.me/{whatsappNumber}?text=...` |
| 13 | Google Maps integration | **Implemented** | Responsive map embed with one-click "Get Directions on Google Maps" action |
| 14 | Instagram accessible in footer | **Implemented** | Official Instagram link (`https://www.instagram.com/rangmahalbyshantam/`) + visual preview showcase |
| 15 | Burgundy, beige & cream visual identity | **Implemented** | Cohesive luxury design system across all sections and modals |
| 16 | Mobile, tablet & desktop responsiveness | **Implemented** | Fully responsive layout tested across screen sizes |
| 17 | No fabricated business details | **Implemented** | Only authentic architectural principles; clear placeholders for client confirmation |
| 18 | No unnecessary features | **Implemented** | Clean, intentional, bespoke code without extraneous bloat |

---

## 3. How to Update Content (Client Handover Guide)

All company details, contact numbers, categories, projects, and photographs are centralized in **`src/config/siteConfig.ts`**. You do **not** need to touch UI components to update business information!

### A. Updating the WhatsApp Number & Contact Details
Open `src/config/siteConfig.ts` and update the `contact` block:
```typescript
contact: {
  phoneDisplay: '+91 98765 43210 (Studio Enquiries)',
  phoneRaw: '+919876543210',
  whatsappNumber: '919876543210', // Country code + phone without + or spaces
  email: 'enquiries@rangmahalbyshantam.com',
  address: {
    line1: 'Your Studio Address Here',
    cityState: 'Mumbai, Maharashtra',
    country: 'India',
    note: 'By prior appointment only'
  },
  googleMapsEmbedUrl: 'YOUR_GOOGLE_MAPS_EMBED_URL',
  googleMapsDirectionsUrl: 'YOUR_GOOGLE_MAPS_SHARE_URL'
}
```

### B. Updating Projects
In `src/config/siteConfig.ts`, find the `projects` array:
- Add or edit project titles, design styles (`Minimalist`, `Modern Luxury`, `Modern Traditional`, etc.).
- Update cover images and the `gallery` array with high-resolution photography.
- Update project overview specifications (palette, noble materials, key innovations).

### C. Updating Interior Space Categories
In `src/config/siteConfig.ts`, find the `categories` array:
- Add or modify spaces (Master Bedroom, Living Room, etc.).
- Update cover image, subtitle, description, and individual room photographs.

### D. Updating "Our Work" Collective Gallery
In `src/config/siteConfig.ts`, find `ourWork`:
- Add photographs with title, category, and design style.

---

## 4. Development & Build Commands

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## 5. Technology Stack

- **Framework**: React 18 with TypeScript
- **Bundler & Build Tool**: Vite 5
- **Styling**: Tailwind CSS with custom luxury typography and color extensions
- **Icons**: Lucide React
- **Fonts**: Google Fonts (*Cinzel*, *Playfair Display*, *Montserrat*)
