# Community Care - Nonprofit Demo Website

A clean, modern, fully responsive website designed to demonstrate best practices in nonprofit web design, user experience, and community engagement.

## 📋 Project Overview

This is a **static website** (HTML, CSS, JavaScript) showcasing a fictional nonprofit organization called "Community Care." It's designed to serve as both a **live demo** and a **template** for nonprofits looking to establish or improve their web presence.

### Key Features
- ✅ **Fully Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- ✅ **Accessibility First** - Semantic HTML, proper contrast ratios, keyboard navigation
- ✅ **Modern, Calm Aesthetic** - Professional color palette suitable for humanitarian work
- ✅ **User-Focused Navigation** - Clear structure, easy to find information
- ✅ **Mobile Menu** - Hamburger navigation for smaller screens
- ✅ **Interactive Elements** - Smooth scrolling, form validation, FAQ accordions
- ✅ **Email Integration** - Ready-to-use mailto: links for volunteers and inquiries
- ✅ **Print-Friendly** - Optimized CSS for printing
- ✅ **Performance-Optimized** - Lightweight, fast-loading assets

---

## 📂 Project Structure

```
nonprofit/
├── index.html              # Home page with mission, values, and stats
├── volunteer.html          # Volunteer opportunities, testimonials, FAQ
├── events-news.html        # Upcoming events, recent news, archive
├── styles.css              # Complete responsive stylesheet
├── script.js               # Interactive features and utilities
└── README.md               # This file
```

### File Descriptions

#### **index.html** - Home Page
- Hero section with mission statement
- Core values displayed as cards
- Quick impact statistics
- Call-to-action sections
- Contact information and form
- Footer with social links

#### **volunteer.html** - Volunteer Page
- Introduction to volunteering
- 6 volunteer opportunity cards with:
  - Role description
  - Time commitment badge
  - Location and schedule
  - Direct email application links
- 3 volunteer testimonials
- FAQ section (expandable details)
- Final call-to-action

#### **events-news.html** - Events & News Page
- 6 upcoming event cards with:
  - Date display (month/day)
  - Event description
  - Time, location, and details
  - RSVP via email button
- 6 recent news posts with dates
- News archive organized by month
- Newsletter signup form

#### **styles.css** - Stylesheet (2,000+ lines)
- CSS custom properties for colors and spacing
- Mobile-first responsive design
- Comprehensive component styles
- Breakpoints for tablet (1024px) and mobile (768px, 480px)
- Accessibility features (focus states, print styles)
- Smooth transitions and hover effects

#### **script.js** - JavaScript (500+ lines)
- Mobile menu toggle (hamburger)
- Navigation link active state
- Form validation
- Smooth scroll for anchor links
- FAQ accordion functionality
- Notification system
- Scroll-to-top button
- Utility functions (debounce, date formatting)

---

## 🎨 Design System

### Color Palette
- **Primary (Forest Green)**: `#2d6a4f` - Trust, growth, nature
- **Primary Light**: `#40916c` - Secondary accents
- **Secondary (Vibrant Green)**: `#52b788` - Call-to-action buttons
- **Accent (Gold)**: `#d4af37` - Highlights, emphasis
- **Light Background**: `#f1faee` - Soft, welcoming
- **Text**: `#1b263b` - Dark blue-grey for readability
- **Light Text**: `#52576d` - Secondary information
- **Border**: `#e0e0e0` - Subtle separators

### Typography
- **Font Family**: System fonts (Segoe UI, Roboto, -apple-system)
- **Sizes**: Responsive scaling from 0.875rem to 3rem
- **Weight**: 400 (regular), 500 (medium), 600 (semibold)
- **Line Height**: 1.6 (body), 1.3 (headings)

### Spacing System
- XS: 0.5rem (8px)
- SM: 1rem (16px)
- MD: 1.5rem (24px)
- LG: 2rem (32px)
- XL: 3rem (48px)
- XXL: 4rem (64px)

### Component Library
- Buttons (primary, secondary)
- Cards (opportunity, testimonial, event, news)
- Forms (contact, newsletter)
- Grids (values, opportunities, testimonials, events, news)
- Navigation (header, mobile menu, footer)

---

## 📱 Responsive Breakpoints

```
Desktop:   1200px+ (full layout)
Tablet:    768px - 1024px (adjusted grids, collapsed nav)
Mobile:    < 768px (single column, hamburger menu)
Small:     < 480px (reduced padding, optimized spacing)
```

Each breakpoint adjusts:
- Grid layouts (multi-column to single-column)
- Font sizes (larger on desktop, readable on mobile)
- Spacing and padding
- Navigation (visible menu to hamburger)
- Button layout (side-by-side to stacked)

---

## 🔧 How to Use

### Opening the Website
1. **Local Development**: Open `index.html` in your browser
2. **Live Server**: Use VS Code Live Server extension for auto-refresh
3. **Web Server**: Deploy to any web hosting service

### Customization Guide

#### Change Organization Name
1. Update `<h1>Community Care</h1>` in all HTML files
2. Update `<title>` tags for page titles
3. Update footer text with your organization name

#### Change Contact Information
1. **Email**: Update `hello@communitycare.org` with your email
2. **Phone**: Update `(555) 123-4567` with your number
3. **Address**: Update the address in index.html contact section

#### Update Content
- **Mission**: Edit the hero section text in index.html
- **Values**: Modify the 4 value cards and descriptions
- **Volunteer Roles**: Update or replace the 6 opportunity cards
- **Events**: Modify event dates, times, and descriptions
- **News**: Replace with your actual news posts

#### Change Colors
Edit the CSS custom properties in `styles.css`:
```css
:root {
    --color-primary: #2d6a4f;        /* Change this */
    --color-secondary: #52b788;      /* And this */
    /* etc. */
}
```

#### Add Images
1. Create an `images/` folder
2. Add your image files
3. Update HTML to reference: `<img src="images/your-image.jpg" alt="Description">`
4. Add CSS for image styling as needed

#### Modify Fonts
```css
--font-family: 'Your Font Name', system fonts...
```

---

## 📧 Email Integration

All email links use `mailto:` protocol. When clicked, they open the user's default email client:

```html
<a href="mailto:hello@communitycare.org?subject=Volunteer%20Interest">Email to Apply</a>
```

To change:
1. Replace `hello@communitycare.org` with your email
2. URL-encode spaces: space = `%20`
3. Pre-populate subject lines for better organization

---

## ♿ Accessibility Features

✅ **Semantic HTML**
- Proper heading hierarchy (h1 → h6)
- `<main>`, `<nav>`, `<footer>` elements
- `<article>` for news posts
- `<section>` for content areas

✅ **Keyboard Navigation**
- All interactive elements accessible via Tab key
- Focus states clearly visible (3px blue outline)
- Skip-to-content link available (hidden, reveals on focus)

✅ **Color Contrast**
- Text contrast meets WCAG AA standards
- Color not used as only means of communication
- Multiple visual indicators (color + icons/text)

✅ **ARIA Labels**
- Form inputs have associated labels
- Hamburger menu has `aria-label`
- Images can have alt text

✅ **Mobile Accessibility**
- Touch targets at least 44×44px
- Proper button sizing for mobile
- Mobile menu large enough for easy interaction

---

## 🚀 Performance Optimization

- **No external dependencies** - Pure HTML, CSS, JS
- **Minimal JavaScript** - Only ~500 lines for essential features
- **CSS Grid & Flexbox** - Modern, efficient layouts
- **Lazy loading ready** - Code structure supports image lazy loading
- **Mobile-first CSS** - Lighter initial payload
- **Optimized images** - Use compressed JPG/PNG
- **No ads or trackers** - Clean, fast page loads

### Performance Tips
1. Compress images using TinyPNG or similar
2. Use WebP format for images (with JPG fallback)
3. Minify CSS and JS in production
4. Consider caching headers if hosting on a server
5. Use a CDN for static assets if needed

---

## 🔒 Security Considerations

✅ **Built-in Security**
- No sensitive data stored in HTML/CSS/JS
- Email forms use `mailto:` (no server-side processing)
- No database or authentication system
- No third-party scripts or trackers

⚠️ **When Deploying**
- Use HTTPS (SSL certificate)
- Keep any backend services secure
- If adding a form processor, validate on server-side
- Implement CSRF protection for any forms
- Monitor for security vulnerabilities

---

## 📋 Content Checklist for Your Organization

Before deploying, update:

- [ ] Organization name and tagline
- [ ] Logo and branding colors
- [ ] Mission statement
- [ ] Core values (or replace the 4 defaults)
- [ ] Hero image/background (optional)
- [ ] Contact email and phone number
- [ ] Volunteer opportunities (roles, times, descriptions)
- [ ] Volunteer testimonials (or remove section)
- [ ] Upcoming events (dates, times, descriptions)
- [ ] News posts (or replace with your stories)
- [ ] Footer links (social media, privacy policy, etc.)
- [ ] Social media links (Facebook, Twitter, Instagram)
- [ ] Address and contact information

---

## 🎯 SEO & Web Presence

### Basic SEO
- ✅ Semantic HTML structure
- ✅ Descriptive page titles
- ✅ Meta descriptions (add to `<head>`)
- ✅ Mobile-responsive design
- ✅ Fast page load

### To Enhance SEO:
1. Add meta descriptions to each page
2. Optimize image alt text
3. Create a `sitemap.xml`
4. Add `robots.txt`
5. Set up Google Search Console
6. Use Google Analytics

### Example Meta Tags
```html
<meta name="description" content="Your page description here">
<meta name="keywords" content="nonprofit, volunteer, community">
<meta property="og:title" content="Community Care">
<meta property="og:description" content="Description here">
<meta property="og:image" content="image-url.jpg">
```

---

## 📞 Support & Questions

This is a **demo template**. To customize further:

1. **Edit HTML**: Modify content directly in the files
2. **Edit CSS**: Update `styles.css` for colors, fonts, layout
3. **Edit JavaScript**: Modify `script.js` for interactive features
4. **Add Features**: Extend with additional pages, sections, or functionality

### Common Modifications
- **Add a blog**: Expand events-news.html to a full blog
- **Add a donation page**: Create `donate.html` with payment processor integration
- **Add a map**: Embed Google Maps in the contact section
- **Add a calendar**: Integrate a calendar widget for events
- **Connect a CMS**: The structure is ready for migration to WordPress, etc.

---

## 📄 License & Usage

This template is provided as-is for nonprofit use. Feel free to:
- Customize colors, fonts, and content
- Add or remove sections
- Extend with additional functionality
- Deploy to production

---

## 🎓 Learning Resources

Understanding this codebase:

1. **HTML Structure**: Review semantic elements and form structure
2. **CSS Techniques**: Mobile-first, CSS Grid, Flexbox, custom properties
3. **JavaScript**: Event listeners, DOM manipulation, form validation
4. **Responsive Design**: Media queries and breakpoints
5. **Accessibility**: ARIA labels, semantic HTML, focus management

---

## 🎉 Features Roadmap (Optional Enhancements)

- [ ] Dark mode toggle
- [ ] Multi-language support (i18n)
- [ ] Search functionality for news
- [ ] Event calendar widget
- [ ] Donation payment integration
- [ ] Blog with categories
- [ ] Gallery or media section
- [ ] Testimonials carousel
- [ ] Impact counter (animated)
- [ ] Email newsletter backend

---

## Version Information

- **Created**: January 2026
- **Template Version**: 1.0
- **Browser Support**: All modern browsers (Chrome, Firefox, Safari, Edge)
- **Mobile OS**: iOS 12+, Android 4.4+

---

## Questions?

Refer to the inline comments in each file:
- **styles.css**: Contains commented sections for each component
- **script.js**: Detailed function documentation
- **HTML files**: Semantic structure with comments for major sections

Happy building! 🌱
# nonprofit
