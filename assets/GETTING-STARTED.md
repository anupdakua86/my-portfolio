# 🚀 Getting Started with Your Portfolio

Welcome! This guide will help you set up and customize your portfolio website.

## 📦 What You Have

Your portfolio includes:

### Core Files
- **`index.html`** - Main HTML file with all sections (Home, About, Skills, Projects, Experience, Contact)
- **`css/style.css`** - Complete styling with animations and responsive design
- **`js/main.js`** - Interactive functionality (navigation, form handling, scroll effects)

### Documentation
- **`README.md`** - Main documentation with features and customization guide
- **`assets/DEPLOYMENT-GUIDE.md`** - Step-by-step deployment instructions
- **`assets/CONTACT-FORM-INTEGRATION.md`** - How to connect your contact form

### Assets (in `assets/` folder)
- SVG icons and decorative elements
- Favicon for browser tab
- Project placeholder icons

---

## ⚡ Quick Start (5 Minutes)

### Step 1: Open the Website

Simply double-click `index.html` to open it in your browser. No installation needed!

### Step 2: Customize Your Information

Open `index.html` and update these sections:

#### Hero Section (Top of file):
```html
<h1 class="name fade-in-up">Your Name</h1>
<p class="title fade-in-up delay-1">Full Stack Developer & UI/UX Enthusiast</p>
<p class="subtitle fade-in-up delay-2">Building accessible, performant, and secure web applications</p>
```

#### About Section (Search for `id="about"`):
Replace the paragraph text with your story.

#### Projects Section:
Each project is in a `.project-card`. Update:
- Project title
- Description
- Technology tags
- Links to code/demo

#### Experience Section:
Update each job entry with your work history.

#### Contact Section:
```html
<a href="mailto:your.email@example.com" class="contact-card email-card">
    <p>your.email@example.com</p>
</a>
<!-- Update social media links similarly -->
```

### Step 3: Test Locally

Open `index.html` in your browser and test:
- ✅ Navigation works smoothly
- ✅ All sections scroll properly
- ✅ Mobile view looks good (resize browser)
- ✅ Form validation works

---

## 🎨 Customization Options

### Change Colors

Edit CSS variables at the top of `css/style.css`:

```css
:root {
    --color-primary: #6366f1;        /* Main accent color */
    --color-secondary: #ec4899;      /* Secondary accent */
    --color-accent: #06b6d4;         /* Tertiary accent */
    --color-bg-dark: #0f172a;        /* Background dark */
}
```

### Change Font

Replace the font family in CSS variables:

```css
--font-family-base: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
```

For custom fonts, add to `<head>` of `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
<style>
    body { font-family: 'Inter', sans-serif; }
</style>
```

### Add Your Own Images

1. Place images in `assets/` folder
2. Update project cards to use your screenshots:

```html
<div class="project-image">
    <img src="assets/my-project.jpg" alt="Project Screenshot" 
         style="width: 100%; height: 180px; object-fit: cover;">
</div>
```

---

## 🔗 Connect Your Contact Form

Choose one of these methods (see `assets/CONTACT-FORM-INTEGRATION.md` for details):

### Option A: Formspree (Easiest)
1. Sign up at [formspree.io](https://formspree.io/)
2. Get your endpoint URL
3. Replace the form handler in `js/main.js`

### Option B: Netlify Forms
- Automatically enabled if hosting on Netlify
- Just rename form file or add name attribute

### Option C: EmailJS (JavaScript-based)
- Works with any hosting
- Sign up at [emailjs.com](https://www.emailjs.com/)

---

## 🌐 Deploy to GitHub Pages

### Quick Steps:

1. **Push to GitHub** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Select source: `main` branch, `/ (root)` folder
   - Click Save

3. **Wait 1-2 minutes** for build to complete

4. **Your site is live at**: 
   ```
   https://YOUR_USERNAME.github.io/REPO_NAME
   ```

### Add Custom Domain (Optional):

1. Buy domain from Namecheap, GoDaddy, etc.
2. Configure DNS records as per `assets/DEPLOYMENT-GUIDE.md`
3. Update GitHub Pages settings with custom domain

---

## 📱 Mobile Testing

Test your portfolio on:
- iPhone (Safari)
- Android phone (Chrome)
- iPad/Tablet

Check that:
- Navigation menu works on mobile
- Text is readable
- Images load properly
- Forms are easy to fill out

---

## 🔒 Security Checklist

Your portfolio already includes:
- ✅ XSS protection (input sanitization)
- ✅ Content Security Policy headers
- ✅ CSRF protection
- ✅ Secure form handling

Before deployment, ensure:
- [ ] All personal info is updated
- [ ] No console.log() statements remain
- [ ] Form integration is properly configured
- [ ] HTTPS is enabled (automatic on GitHub Pages)

---

## 📊 Performance Tips

Your portfolio is already optimized with:
- Zero external dependencies
- Debounced scroll events
- Lazy loading support
- Minimal JavaScript footprint

Expected Lighthouse scores: 95+ across all categories!

---

## 🎯 Next Steps

1. **Customize content** - Add your real projects and experience
2. **Connect contact form** - Choose a form service
3. **Test thoroughly** - Check on multiple devices
4. **Deploy to GitHub Pages** - Follow deployment guide
5. **Share your link** - Start showcasing your work!

---

## 🆘 Need Help?

### Common Issues:

**Form not submitting?**
- See `assets/CONTACT-FORM-INTEGRATION.md` for setup instructions

**Animations not working?**
- Check browser console for errors (F12 → Console)
- Ensure CSS is loading correctly

**Mobile menu not appearing?**
- Open DevTools and check if JavaScript loaded
- Try clearing cache and refreshing

### Resources:
- [MDN Web Docs](https://developer.mozilla.org/) - Browser APIs reference
- [Web.dev](https://web.dev/) - Best practices
- [A11y Project](https://www.a11yproject.com/) - Accessibility guide

---

## 🎉 Congratulations!

You now have a professional, secure portfolio website ready to showcase your work.

**Remember:** Keep it updated with new projects and skills!

Good luck with your job search or freelance opportunities! 🚀
