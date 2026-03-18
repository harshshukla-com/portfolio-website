# Professional Portfolio Website

A modern, responsive portfolio website built with HTML5, CSS3, and JavaScript. Perfect for showcasing your projects, skills, and experience.

## Features

✨ **Modern Design**
- Clean and professional aesthetic
- Gradient effects and smooth animations
- Fully responsive (mobile, tablet, desktop)
- Smooth scrolling navigation

🎨 **Key Sections**
- **Hero Section**: Eye-catching introduction with animated elements
- **About**: Personal bio and statistics
- **Projects**: Showcase of featured projects with tags
- **Skills**: Organized skill categories with hover effects
- **Contact**: Contact form and multiple contact methods

📱 **Responsive Design**
- Mobile-first approach
- Works seamlessly on all devices
- Hamburger menu for mobile navigation
- Optimized touch interactions

⚡ **Interactive Elements**
- Smooth scrolling navigation
- Hover animations and transitions
- Form validation
- Mobile menu toggle
- Intersection Observer for scroll animations
- Typing animation for role titles
- Counter animation for statistics

## File Structure

```
portfolio-website/
├── index.html          # Main HTML file
├── styles.css          # Complete styling (with responsive design)
├── script.js           # JavaScript interactivity
└── README.md           # This file
```

## Getting Started

### Method 1: Open Directly in Browser
1. Simply double-click `index.html` to open it in your default browser
2. Or right-click → "Open with" → Select your browser

### Method 2: Using a Local Server (Recommended)
For better performance and features, use a local web server:

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Using Node.js (with http-server):**
```bash
npm install -g http-server
http-server
```

**Using VS Code Live Server:**
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html` → "Open with Live Server"

## Customization Guide

### 1. Personal Information
Edit the following in `index.html`:

**Hero Section:**
```html
<h1 class="hero-title">Hi, I'm Harsh</h1>
<p class="hero-subtitle">Full Stack Developer & UI/UX Designer</p>
```

**Contact Information:**
```html
<p>harsh@example.com</p>
<p>+1 (555) 123-4567</p>
<p>San Francisco, CA</p>
```

### 2. Projects
Update the projects grid in the Projects section. Example:
```html
<div class="project-card">
    <div class="project-image">
        <i class="fas fa-globe"></i>
    </div>
    <h3>Your Project Title</h3>
    <p>Project description...</p>
    <div class="project-tags">
        <span>Technology1</span>
        <span>Technology2</span>
    </div>
    <a href="#" class="project-link">View Project <i class="fas fa-arrow-right"></i></a>
</div>
```

### 3. Skills
Modify the skills in the Skills section:
```html
<div class="skill-category">
    <h3>Your Category</h3>
    <ul>
        <li>Skill 1</li>
        <li>Skill 2</li>
        <li>Skill 3</li>
    </ul>
</div>
```

### 4. Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #6366f1;      /* Main blue */
    --secondary-color: #ec4899;    /* Pink accent */
    --text-dark: #1f2937;          /* Dark text */
    --text-light: #6b7280;         /* Light text */
}
```

### 5. Social Links
Update social media links in the Contact section:
```html
<a href="https://linkedin.com/in/yourprofile" title="LinkedIn">
    <i class="fab fa-linkedin"></i>
</a>
```

### 6. Statistics
Update the "About" section statistics:
```html
<div class="stat">
    <h3>50+</h3>
    <p>Projects Completed</p>
</div>
```

## JavaScript Features

### Contact Form
- Email validation
- Required field checking
- Success feedback
- Form reset after submission

### Mobile Menu
- Hamburger toggle
- Auto-close on link click
- Smooth responsive behavior

### Scroll Animations
- Fade-in animations for cards
- Active link highlighting
- Parallax effects
- Intersection Observer API

### Typing Animation
- Rotating role titles
- Smooth character typing
- Auto-repeat animation

## Dependencies

### External Libraries
- **Font Awesome 6.4**: Icon library (via CDN)
  - Link: https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css
  - 100+ professional icons available

### No Build Tools Required
- Pure HTML5
- Vanilla CSS3
- Vanilla JavaScript (ES6+)
- Works without npm, webpack, or build process

## Browser Compatibility

✅ Chrome (Latest)
✅ Firefox (Latest)
✅ Safari (Latest)
✅ Edge (Latest)
✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Tips

1. **Optimize Images**: Replace placeholder elements with actual project images
2. **Lazy Loading**: Add `loading="lazy"` to image tags
3. **Minify**: Use tools to minify CSS and JS for production
4. **CDN**: Host Font Awesome from a CDN (already included)
5. **Caching**: Set up HTTP caching for static assets

## Form Submission

The current contact form shows an alert. To handle form submissions properly:

### Option 1: Email Service (Recommended)
```javascript
// Use a service like Formspree, EmailJS, or Netlify Forms
// Update the form action attribute
```

### Option 2: Backend Integration
```javascript
// Send form data to your backend API
fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
})
```

### Option 3: Static Site Services
- Netlify Forms (free)
- Formspree (free tier available)
- Basin (simple endpoint service)

## Deployment

### Free Hosting Options

**GitHub Pages:**
1. Create a GitHub repository
2. Push your files
3. Enable GitHub Pages in settings
4. Your site will be live at `username.github.io`

**Netlify:**
1. Drag and drop your folder
2. Get instant hosting with custom domain support
3. Auto-deploys from Git

**Vercel:**
1. Connect your Git repository
2. One-click deployment
3. Automatic SSL and CDN

**Firebase Hosting:**
1. Install Firebase CLI
2. Run `firebase init` and `firebase deploy`
3. Free tier available

## SEO Optimization

Add to `<head>` section:
```html
<meta name="description" content="Professional portfolio of [Your Name]">
<meta name="keywords" content="developer, portfolio, web design">
<meta name="author" content="Your Name">
<meta property="og:title" content="Your Portfolio">
<meta property="og:description" content="Portfolio description">
<meta property="og:image" content="preview-image.jpg">
```

## Additional Enhancements

Consider adding:
- Blog section with articles
- Case studies for major projects
- Client testimonials
- Download resume button
- Dark mode toggle
- Search functionality
- Analytics (Google Analytics)

## Troubleshooting

**Icons not showing:**
- Check internet connection (Font Awesome loaded from CDN)
- Clear browser cache
- Verify CDN link is correct

**Form not working:**
- Check browser console for errors
- Ensure form has proper input names
- Verify email validation regex

**Responsive issues:**
- Test in browser dev tools (F12)
- Check viewport meta tag is present
- Clear browser cache

## License

Free to use and modify for personal or commercial projects.

## Support & Questions

For questions or issues:
1. Check this README for solutions
2. Review the commented code sections
3. Test in browser DevTools (F12)
4. Check Font Awesome documentation for icons

---

**Happy Building! 🚀**

Made with ❤️ using HTML5, CSS3, and JavaScript
