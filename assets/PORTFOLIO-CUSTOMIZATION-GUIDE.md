# 🎨 Portfolio Customization Guide - Anup Dakua

Your portfolio is now fully customized with your professional information! This guide shows you how to further personalize it.

---

## ✅ What's Already Set Up

### Personal Information (Complete)
- **Name**: Anup Dakua
- **Title**: Associate Director | Engineering Manager | Lead Consultant
- **Email**: anup.dakua@gmail.com
- **Phone**: +91 8411883884
- **Location**: Pune, India 411028
- **LinkedIn**: linkedin.com/in/anup-dakua

### Professional Summary (Complete)
Your professional summary highlighting 16+ years in banking sector, cloud infrastructure, and full-stack solutions.

### Experience Timeline (Complete)
All 7 positions documented:
1. Associate Director at HSBC (June 2023 - Present)
2. Senior Consultant at HSBC (March 2020 - June 2023)
3. Consultant Specialist at HSBC (March 2018 - Feb 2020)
4. Senior Software Engineer at HSBC (Sept 2016 - Feb 2018)
5. Consultant at Capgemini (Dec 2014 - Aug 2016)
6. Software Engineer at CenturyLink (July 2012 - Nov 2014)
7. Software Engineer at Wipro (Dec 2009 - July 2012)

### Skills Categories (Complete)
- Leadership & Management
- Cloud & Infrastructure (AWS, Terraform, K8s)
- Platforms & UI (AEM, Angular, ReactJS)
- Back-End & DevOps (Java, Spring Boot, Node.js, Python)
- Monitoring & Security (Splunk, AppDynamics)
- Languages (Hindi, Bengali, English)

### Certifications Displayed (Complete)
- AWS Certified Solutions Architect – Associate
- HashiCorp Certified Terraform Associate
- Certified Associate in Python Programming (PCAP)
- Associate Oracle Cloud Infrastructure Foundation

### Awards & Recognition (Complete)
- Circle of Excellence Team Award — HSBC, 2024
- Pat on the Back Award — HSBC, 2019 & 2020
- Customer Delight / Star of the Month — Capgemini
- Best Innovation Team Award — CenturyLink
- Feather on the Cap Award — Wipro

---

## 🎨 Optional Customizations

### 1. Change Color Theme

Edit CSS variables at the top of `css/style.css`:

```css
:root {
    --color-primary: #6366f1;        /* Main accent (purple) */
    --color-secondary: #ec4899;      /* Secondary (pink) */
    --color-accent: #06b6d4;         /* Tertiary (cyan) */
    
    /* Alternative color schemes: */
    /* Blue Professional Theme */
    --color-primary: #2563eb;        /* Blue */
    --color-secondary: #7c3aed;      /* Purple */
    --color-accent: #0891b2;         /* Teal */
    
    /* Green Tech Theme */
    --color-primary: #10b981;        /* Emerald */
    --color-secondary: #06b6d4;      /* Cyan */
    --color-accent: #f59e0b;         /* Amber */
}
```

### 2. Add Your Own Project Screenshots

Replace the placeholder icons with actual project screenshots:

**In `index.html`, find each `.project-image` div:**

```html
<div class="project-image">
    <!-- Option A: Use your screenshot -->
    <img src="assets/project1-screenshot.png" 
         alt="Banking Platform Modernization Screenshot" 
         style="width: 100%; height: 180px; object-fit: cover;">
    
    <!-- OR keep the icon (currently set) -->
    <span class="project-icon">🏦</span>
</div>
```

**Place screenshots in `assets/` folder:**
- `project1-screenshot.png`
- `project2-screenshot.png`
- etc.

### 3. Add GitHub Repository Links

Update project links to point to your actual code:

```html
<div class="project-links">
    <!-- Replace # with your actual GitHub URLs -->
    <a href="https://github.com/anup-dakua/banking-platform-migration" 
       target="_blank" rel="noopener noreferrer" 
       aria-label="View Banking Platform Migration on GitHub">Code</a>
    
    <a href="#" class="link-btn" aria-label="Live demo">Demo</a>
</div>
```

### 4. Add More Projects

Copy an existing project card and update:

```html
<!-- Copy this entire article block -->
<article class="project-card">
    <div class="project-image">
        <span class="project-icon">🚀</span>
    </div>
    <div class="project-content">
        <h3>New Project Title</h3>
        <p>Your project description here...</p>
        <ul class="tech-tags">
            <li>Tech1</li>
            <li>Tech2</li>
        </ul>
        <div class="project-links">
            <a href="#" class="link-btn" aria-label="View code">Code</a>
        </div>
    </div>
</article>
```

### 5. Update Contact Form Integration

**Option A: Use Formspree (Recommended)**

1. Go to [formspree.io](https://formspree.io/) and create account
2. Create new form, get your endpoint URL
3. In `js/main.js`, find `simulateApiCall` function:

```javascript
async function simulateApiCall(formData) {
    const submitUrl = 'https://formspree.io/f/YOUR_FORM_ID'; // Replace
    
    const response = await fetch(submitUrl, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(elements.contactForm),
        credentials: 'same-origin'
    });

    if (!response.ok) throw new Error('Network error');
    return response.json();
}
```

**Option B: Use Netlify Forms (if hosting on Netlify)**

Just remove the form handler and let Netlify handle it automatically.

### 6. Add EmailJS for Direct JavaScript Emails

1. Sign up at [emailjs.com](https://www.emailjs.com/)
2. Get your Public Key, Service ID, Template ID
3. Update `simulateApiCall` in `js/main.js`:

```javascript
async function simulateApiCall(formData) {
    const emailJS = window.EmailJS.init('YOUR_PUBLIC_KEY');
    
    const templateParams = {
        to_email: config.contactInfo.email, // Anup's email
        from_name: formData.get('name'),
        subject: formData.get('subject') || 'Portfolio Contact',
        message: formData.get('message')
    };

    try {
        await emailJS.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', 
                               elements.contactForm);
        return Promise.resolve({ success: true });
    } catch (error) {
        console.error('EmailJS error:', error);
        throw error;
    }
}
```

### 7. Add Google Analytics (Optional)

In `index.html`, inside `<head>` tag, add before closing `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

**Privacy-friendly alternatives:**
- [Plausible](https://plausible.io/) - Lightweight, privacy-focused
- [Fathom](https://usefathom.com/) - Simple, no tracking

### 8. Add Custom Font (Optional)

In `index.html`, inside `<head>` tag:

```html
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">

<!-- Update in css/style.css, find --font-family-base and change to: -->
--font-family-base: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
```

### 9. Add More Social Media Links

In the footer section of `index.html`:

```html
<nav class="social-links" aria-label="Social navigation">
    <a href="https://linkedin.com/in/anup-dakua" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">💼</a>
    
    <!-- Add your GitHub -->
    <a href="https://github.com/YOUR_USERNAME" target="_blank" rel="noopener noreferrer" aria-label="GitHub">🐙</a>
    
    <!-- Add your Twitter/X -->
    <a href="https://twitter.com/YOUR_HANDLE" target="_blank" rel="noopener noreferrer" aria-label="Twitter">🐦</a>
    
    <!-- Add your Instagram (optional) -->
    <a href="#" aria-label="Instagram">📷</a>
</nav>
```

### 10. Update Favicon

Replace the default briefcase icon with your own:

In `index.html`, find the favicon link and update:

```html
<link rel="icon" type="image/svg+xml" 
      href="assets/favicon-custom.svg">
```

Create `assets/favicon-custom.svg` with your preferred icon.

---

## 📱 Mobile Optimization Tips

### Test on Real Devices
- iPhone (Safari) - iOS Safari has unique behaviors
- Android phone (Chrome) - Most common mobile browser
- iPad/Tablet - Test landscape and portrait modes

### Common Mobile Fixes

**If navigation menu doesn't work:**
1. Clear browser cache
2. Check JavaScript console for errors (F12 → Console)
3. Ensure `nav-toggle` element exists in HTML

**If text is too small:**
Add to `<head>`:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
```

---

## 🔒 Security Checklist

Before deploying, ensure:

- [x] All personal information updated (✅ Complete)
- [ ] No console.log() statements in production (optional cleanup)
- [ ] Form integration configured (choose one method above)
- [ ] HTTPS enabled on hosting platform (automatic on GitHub Pages/Netlify)
- [ ] Social media links use `target="_blank" rel="noopener noreferrer"` (✅ Already set)

---

## 📊 Performance Optimization

Your portfolio is already optimized with:
- Zero external dependencies
- Debounced scroll events
- Throttled resize handlers
- Minimal JavaScript footprint

**Additional optimizations you can add:**

### 1. Minify CSS/JS for Production

Create `package.json` scripts (already exists):

```json
{
  "scripts": {
    "build:css": "cssnano ./css/style.css -o ./css/style.min.css",
    "build:js": "terser ./js/main.js -o ./js/main.min.js -c -m"
  }
}
```

Install minification tools:
```bash
npm install --save-dev cssnano terser
```

### 2. Enable Gzip Compression

Most hosting platforms do this automatically (GitHub Pages, Netlify, Vercel).

### 3. Use CDN for Fonts (if added)

When using Google Fonts, they're already served via their global CDN.

---

## 🎯 SEO Optimization

Your meta tags are already set up:
- Title: "Anup Dakua | Associate Director & Engineering Manager"
- Description optimized with keywords
- Open Graph tags for social sharing

**Additional SEO improvements:**

### 1. Add Schema.org Markup (Optional)

In `index.html`, inside `<head>` tag, add before closing `</head>`:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Anup Dakua",
  "jobTitle": "Associate Director | Engineering Manager",
  "url": "",
  "sameAs": [
    "https://linkedin.com/in/anup-dakua"
    <!-- Add other social profiles here -->
  ],
  "worksFor": {
    "@type": "Organization",
    "name": "HSBC Technology India Pvt Ltd"
  },
  "knowsAbout": [
    "AWS", "Kubernetes", "ReactJS", "Angular", 
    "Java Spring Boot", "DevOps", "Cloud Infrastructure"
  ]
}
</script>
```

### 2. Add Article/Portfolio Schema

For better search engine understanding of your portfolio as a professional showcase.

---

## 🚀 Deployment Options

### Option 1: GitHub Pages (Recommended)

**Steps:**
1. Push code to GitHub repository
2. Go to Settings → Pages
3. Select "main" branch and "/" folder
4. Your site will be live at `https://username.github.io/repository-name`

**Custom Domain Setup:**
- Buy domain from Namecheap, GoDaddy, etc.
- Configure DNS A records pointing to GitHub Pages IPs:
  - `185.199.108.153`
  - `185.199.109.153`
  - `185.199.110.153`
  - `185.199.111.153`

### Option 2: Netlify (Easiest)

**Steps:**
1. Go to [Netlify.com](https://www.netlify.com/)
2. Click "Add new site" → "Import an existing project"
3. Drag and drop entire portfolio folder
4. Done! Site is live in ~30 seconds

**Benefits:**
- Free SSL certificate
- Automatic deployments on git push
- Form handling built-in
- Analytics included

### Option 3: Vercel

**Steps:**
1. Go to [Vercel.com](https://vercel.com/)
2. Sign in with GitHub
3. Import your repository
4. Deploy!

---

## 📈 Measuring Success

### Track Your Portfolio's Performance

**Metrics to monitor:**
- Page load time (use Google PageSpeed Insights)
- Bounce rate (if using analytics)
- Form submission count
- Most visited sections

**Tools:**
- [Google Analytics](https://analytics.google.com/) - Full features
- [Plausible](https://plausible.io/) - Privacy-friendly
- [Fathom](https://usefathom.com/) - Simple, no tracking

---

## 🔄 Regular Maintenance

### Monthly Tasks:
1. Update with new projects or achievements
2. Check for broken links
3. Review analytics (if enabled)
4. Test on new devices/browsers

### Quarterly Tasks:
1. Review and update skills section
2. Add new certifications if earned
3. Refresh project screenshots
4. Check hosting platform features/limits

---

## 🆘 Troubleshooting

### Form not submitting?
- Check browser console for errors (F12 → Console)
- Verify form integration method is correctly implemented
- Test with different browsers

### Animations not working?
- Check if browser supports CSS animations
- Ensure `prefers-reduced-motion` not enabled on device
- Open DevTools and check for CSS errors

### Mobile menu not appearing?
- Clear browser cache and reload
- Check JavaScript loaded correctly (F12 → Console)
- Try different mobile device/browser

---

## 📚 Additional Resources

- [MDN Web Docs](https://developer.mozilla.org/) - Browser APIs reference
- [Web.dev](https://web.dev/) - Best practices and performance tips
- [A11y Project](https://www.a11yproject.com/) - Accessibility guide
- [GitHub Pages Documentation](https://pages.github.com/)

---

## ✨ Congratulations!

Your portfolio is now live with all your professional information:

✅ **Complete Profile** - Name, contact info, LinkedIn  
✅ **Professional Summary** - 16+ years experience highlighted  
✅ **Full Experience Timeline** - All 7 positions documented  
✅ **Comprehensive Skills** - 6 categories of expertise  
✅ **Certifications Displayed** - All 4 certifications shown  
✅ **Awards & Recognition** - All corporate awards listed  
✅ **Projects Showcase** - 6 featured projects with tech stacks  

Your portfolio is ready to help you land new opportunities! 🚀

---

**Need help?** Check the main README.md or contact form for support.
