# TaskFlow Landing Page - Components & Props Architecture

## Overview

TaskFlow is a professional React landing page with 8 component-based sections. All components use **prop-based architecture** for data flow (no state management or hooks).

---

## Components & Props Usage

### 1. **Navbar.jsx** (Static)

- **Purpose:** Fixed navigation bar with logo and menu links
- **Props:** None (static content)
- **Data Flow:** Hardcoded navigation links to page sections

### 2. **Hero.jsx** (Reusable with Props)

- **Purpose:** Hero section with gradient background and CTA button
- **Props:**
  - `title` (string) - Main headline
  - `description` (string) - Subtitle text
  - `buttonText` (string) - CTA button label
- **Usage in App.jsx:**
  ```javascript
  <Hero
    title={heroData.title}
    description={heroData.description}
    buttonText={heroData.buttonText}
  />
  ```

### 3. **FeatureCard.jsx** (Reusable Child Component)

- **Purpose:** Individual feature card with icon, title, and description
- **Props:**
  - `title` (string) - Feature name
  - `description` (string) - Feature explanation
  - `icon` (string) - Material icon name (e.g., "settings", "security_check")
- **Usage:** Mapped inside FeaturesSection

### 4. **FeaturesSection.jsx** (Container)

- **Purpose:** Grid container displaying 6 feature cards
- **Props:**
  - `features` (array) - Array of feature objects with title, description, icon
- **Usage in App.jsx:**
  ```javascript
  <FeaturesSection features={featuresData} />
  ```
- **Child Rendering:** Maps each feature to `<FeatureCard />`

### 5. **TestimonialCard.jsx** (Reusable Child Component)

- **Purpose:** Individual testimonial card with 5-star rating and author info
- **Props:**
  - `name` (string) - Author name
  - `role` (string) - Author title/company
  - `message` (string) - Testimonial text
  - `image` (string) - Avatar image path/import from assets
- **Usage:** Mapped inside TestimonialsSection

### 6. **TestimonialsSection.jsx** (Container)

- **Purpose:** Grid container displaying 4 testimonial cards
- **Props:**
  - `testimonials` (array) - Array of testimonial objects with name, role, message, image
- **Usage in App.jsx:**
  ```javascript
  <TestimonialsSection testimonials={testimonialsData} />
  ```
- **Child Rendering:** Maps each testimonial to `<TestimonialCard />`

### 7. **CTASection.jsx** (Reusable with Props)

- **Purpose:** Call-to-action section with gradient background
- **Props:**
  - `heading` (string) - CTA headline
  - `text` (string) - CTA description
  - `buttonText` (string) - Button label
- **Usage in App.jsx:**
  ```javascript
  <CTASection
    heading={ctaData.heading}
    text={ctaData.text}
    buttonText={ctaData.buttonText}
  />
  ```

### 8. **Footer.jsx** (Static)

- **Purpose:** Multi-column footer with company info and links
- **Props:** None (static content)
- **Data Flow:** Hardcoded footer sections and copyright year

---

## Data Flow Architecture

```
App.jsx (Data Source)
├─ defines heroData
├─ defines featuresData (array of 6 items)
├─ defines testimonialsData (array of 4 items with avatar imports)
├─ defines ctaData
│
├─ <Navbar /> (no props)
├─ <Hero {...heroData} />
├─ <FeaturesSection features={featuresData} />
│  └─ Maps: <FeatureCard {...feature} /> (6x)
├─ <TestimonialsSection testimonials={testimonialsData} />
│  └─ Maps: <TestimonialCard {...testimonial} /> (4x)
├─ <CTASection {...ctaData} />
└─ <Footer /> (no props)
```

---

## Props Summary Table

| Component           | Props                          | Type   | Source                         |
| ------------------- | ------------------------------ | ------ | ------------------------------ |
| Navbar              | None                           | Static | Hardcoded                      |
| Hero                | title, description, buttonText | String | `heroData`                     |
| FeatureCard         | title, description, icon       | String | Mapped from `featuresData`     |
| FeaturesSection     | features                       | Array  | `featuresData` (6 items)       |
| TestimonialCard     | name, role, message, image     | String | Mapped from `testimonialsData` |
| TestimonialsSection | testimonials                   | Array  | `testimonialsData` (4 items)   |
| CTASection          | heading, text, buttonText      | String | `ctaData`                      |
| Footer              | None                           | Static | Hardcoded                      |

---

## Key Design Principles

✅ **Props-Based Architecture** - All data flows down via props  
✅ **No State Management** - No useState or useReducer hooks  
✅ **Functional Components** - Pure components receiving and rendering props  
✅ **Reusable Cards** - FeatureCard and TestimonialCard used in grid maps  
✅ **Centralized Data** - All data defined in App.jsx  
✅ **Responsive Design** - CSS handles all responsive behavior  
✅ **Material Icons** - Icon names passed as string props  
✅ **Asset Images** - Avatar images imported and passed to testimonials

---

## File Structure

```
src/
├─ App.jsx                      (Main component + data source)
├─ App.css                      (All styling)
├─ index.css                    (Global + root element styling)
├─ main.jsx                     (Entry point)
└─ components/
   ├─ Navbar.jsx               (Static navigation)
   ├─ Hero.jsx                 (Props: title, description, buttonText)
   ├─ FeatureCard.jsx          (Props: title, description, icon)
   ├─ FeaturesSection.jsx       (Props: features array)
   ├─ TestimonialCard.jsx      (Props: name, role, message, image)
   ├─ TestimonialsSection.jsx  (Props: testimonials array)
   ├─ CTASection.jsx           (Props: heading, text, buttonText)
   └─ Footer.jsx               (Static footer)
└─ assets/
   ├─ avatar1.jpg
   ├─ avatar2.jpg
   ├─ avatar3.jpg
   └─ avatar4.jpg
```

---

## Example: Props Flow for Features Section

```javascript
// App.jsx - Data Definition
const featuresData = [
  {
    title: "Smart Automation",
    description: "Automate repetitive tasks...",
    icon: "automation"
  },
  {
    title: "Real-time Collaboration",
    description: "Work together seamlessly...",
    icon: "group"
  }
  // ... 4 more features
];

// App.jsx - Passing Props
<FeaturesSection features={featuresData} />

// FeaturesSection.jsx - Container
export default function FeaturesSection({ features }) {
  return (
    <section className="features-section">
      <div className="features-grid">
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            title={feature.title}
            description={feature.description}
            icon={feature.icon}
          />
        ))}
      </div>
    </section>
  );
}

// FeatureCard.jsx - Reusable Display Component
export default function FeatureCard({ title, description, icon }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">
        <span className="material-symbols-rounded">{icon}</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
```
