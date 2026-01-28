# 🚀 Quick Start Guide

Welcome! Here's how to get your Community Care nonprofit website up and running in minutes.

---

## 📖 First Steps

### 1. **Open the Website**
   - Double-click `index.html` to open in your browser
   - Or use VS Code Live Server extension for auto-refresh during development

### 2. **Explore the Pages**
   - **Home Page** (`index.html`) - Mission, values, impact stats, contact
   - **Volunteer Page** (`volunteer.html`) - Opportunities, testimonials, FAQ
   - **Events & News** (`events-news.html`) - Upcoming events, news, archive

### 3. **Customize Your Content**

#### Update Your Organization Name
Find and replace in all files:
- `Community Care` → Your organization name
- `hello@communitycare.org` → Your email
- `(555) 123-4567` → Your phone number

#### Update Colors
In `styles.css`, find the `:root` section:
```css
:root {
    --color-primary: #2d6a4f;        /* Main brand color */
    --color-secondary: #52b788;      /* Button/accent color */
    /* Change these to match your nonprofit's branding */
}
```

#### Update Content
- **Mission**: Edit hero section text in `index.html`
- **Volunteer Roles**: Update the 6 opportunity cards
- **Events**: Replace event dates and descriptions
- **News**: Add your actual organization news posts

---

## 📱 Testing Responsive Design

1. Open in browser
2. Press `F12` to open Developer Tools
3. Click device toggle (mobile icon) to test on different screen sizes
4. Test on:
   - Mobile (375px - iPhone SE)
   - Tablet (768px - iPad)
   - Desktop (1200px+)

---

## 🎨 Design Elements

### Color Scheme (Calm, Professional)
- **Green** (Primary): Trust, growth, nature
- **Gold** (Accent): Warmth, appreciation
- **Neutral backgrounds**: Clean, modern look

### Layout Features
✅ Mobile hamburger menu (responsive navigation)
✅ Card-based design (opportunities, events, news)
✅ Clear call-to-action buttons
✅ Footer with social links
✅ Contact form and newsletter signup

---

## 📧 Email Integration

All contact forms use `mailto:` links - no backend needed!

Example:
```html
<a href="mailto:hello@communitycare.org?subject=Inquiry">Email Us</a>
```

**When clicked**, opens the user's default email client.

**Customize**: Replace email addresses and subject lines as needed.

---

## 📂 File Guide

| File | Purpose |
|------|---------|
| `index.html` | Home page with mission & values |
| `volunteer.html` | Volunteer opportunities & testimonials |
| `events-news.html` | Events calendar & news posts |
| `styles.css` | All styling (2,000+ lines, fully responsive) |
| `script.js` | Interactive features (mobile menu, forms, etc.) |
| `README.md` | Full documentation |

---

## ✨ Key Features

✅ **Fully Responsive** - Looks great on all devices  
✅ **Mobile Menu** - Hamburger navigation for smaller screens  
✅ **No Backend Needed** - Pure HTML, CSS, JavaScript  
✅ **Accessible** - WCAG compliant, keyboard navigation  
✅ **Fast** - Lightweight, no external dependencies  
✅ **Email Ready** - mailto: links for contact and applications  
✅ **Print Friendly** - Optimized CSS for printing  
✅ **SEO Ready** - Semantic HTML, structure for search engines  

---

## 🔧 Common Customizations

### Change Button Colors
In `styles.css`:
```css
.button-primary {
    background-color: #52b788;  /* Change this color */
}
```

### Add a Logo Image
```html
<img src="logo.png" alt="Community Care Logo" style="height: 40px;">
```

### Modify Text Content
Simply edit the text directly in HTML files. No special syntax needed.

### Add More Sections
Copy an existing card structure and adapt:
```html
<div class="opportunity-card">
    <!-- Copy and modify -->
</div>
```

---

## 📊 Deployment Options

Ready to go live?

### Free Hosting:
- **GitHub Pages** - Free, easy, perfect for static sites
- **Netlify** - Drag & drop deployment
- **Vercel** - Optimized for web projects
- **Surge.sh** - Simple command-line deployment

### Steps:
1. Create account on your chosen platform
2. Upload/connect your files
3. Get a live URL instantly

### Traditional Hosting:
- Use any web hosting service (Godaddy, Bluehost, etc.)
- Upload files via FTP
- Configure domain name

---

## 🎯 Next Steps

1. **Customize Content**
   - [ ] Update organization name
   - [ ] Change colors to match branding
   - [ ] Update contact information
   - [ ] Add your volunteer opportunities
   - [ ] Add your events and news

2. **Test Everything**
   - [ ] Test on mobile, tablet, desktop
   - [ ] Click all links and buttons
   - [ ] Test email links
   - [ ] Check forms

3. **Deploy**
   - [ ] Choose hosting platform
   - [ ] Upload files
   - [ ] Set up domain
   - [ ] Go live!

4. **Promote**
   - [ ] Share website on social media
   - [ ] Add to email signatures
   - [ ] Submit to search engines
   - [ ] Monitor analytics

---

## 🎓 Learning Tips

### Understanding the Code:
1. **HTML** - Content and structure (what's on the page)
2. **CSS** - Styling and layout (how it looks)
3. **JavaScript** - Interactivity (how it works)

### Edit Safely:
- Make one change at a time
- Test in browser after each change
- Use Ctrl+Z to undo if something breaks

### Get Help:
- Check inline comments in each file
- Review the full README.md for details
- Use browser Developer Tools (F12) to inspect elements

---

## 📞 Support

This template is designed to be **easy to customize**. 

- Edit HTML files to change content
- Edit CSS for colors, fonts, spacing
- Edit JavaScript for interactive features

Everything is documented with clear comments!

---

## 🎉 You're Ready!

Your nonprofit website is ready to go. Start customizing and share with your community!

**Questions?** Check the README.md or review the inline comments in each file.

Happy building! 🌱
