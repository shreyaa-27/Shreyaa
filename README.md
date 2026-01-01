# Portfolio Website

A modern, animated portfolio website perfect for engineering students showcasing projects, hackathons, certificates, and skills.

## Features

- 🎨 **Beautiful Animations**: Smooth scroll animations, hover effects, and transitions
- 📱 **Fully Responsive**: Works perfectly on all devices (desktop, tablet, mobile)
- 🎯 **Modern Design**: Dark theme with gradient accents and glassmorphism effects
- ⚡ **Fast & Lightweight**: Optimized for performance
- 🎭 **Interactive Elements**: Animated counters, skill bars, and timeline

## Sections

1. **Hero Section**: Profile picture placeholder, introduction, and call-to-action buttons
2. **About**: Personal introduction and statistics counter
3. **Projects**: Showcase of your projects with tags and links
4. **Hackathons & Events**: Timeline of competitions and events
5. **Certificates**: Grid of online courses and certifications
6. **Skills**: Animated skill bars and technology tags
7. **Contact**: Contact form and social media links

## How to Customize

### 1. Add Your Profile Picture

Replace the profile picture placeholder in `index.html`:

```html
<!-- Find this section around line 50 -->
<div class="profile-image-placeholder">
    <!-- Replace with: -->
    <img src="path/to/your/photo.jpg" alt="Your Name" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">
</div>
```

### 2. Update Personal Information

- **Name**: Line 54 - Change "Your Name"
- **Subtitle**: Line 55 - Update "Engineering Student | Developer | Innovator"
- **Description**: Line 56 - Update your personal description
- **About Section**: Lines 75-85 - Update your about text
- **Contact Info**: Lines 450-470 - Update email, phone, and location

### 3. Update Statistics

In the About section (around line 90), update the numbers:
- `data-target="15"` - Number of projects
- `data-target="8"` - Number of hackathons
- `data-target="12"` - Number of certificates
- `data-target="20"` - Number of events

### 4. Add Your Projects

Replace the project cards (starting around line 100) with your actual projects:
- Update project titles
- Add project descriptions
- Update technology tags
- Add real project links (GitHub, live demo)

### 5. Update Hackathons & Events

Modify the timeline items (starting around line 200) with your actual:
- Event names
- Dates
- Descriptions
- Achievements/awards

### 6. Add Your Certificates

Update certificate cards (starting around line 280) with:
- Certificate names
- Issuing organizations (Coursera, edX, etc.)
- Completion dates

### 7. Update Skills

Modify skill bars (starting around line 380):
- Change skill names
- Update proficiency percentages (`data-width` attribute)
- Add/remove skill tags

### 8. Update Social Media Links

In the Contact section (around line 460), update your social media links:
- LinkedIn
- GitHub
- Twitter
- Instagram

### 9. Customize Colors

In `styles.css`, modify the CSS variables at the top:

```css
:root {
    --primary-color: #6366f1;      /* Main accent color */
    --secondary-color: #8b5cf6;    /* Secondary color */
    --accent-color: #ec4899;       /* Accent color */
    /* ... */
}
```

## How to Use

1. Open `index.html` in a web browser
2. All files (HTML, CSS, JS) should be in the same folder
3. No build process required - works directly!

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Tips

- Replace placeholder images with your actual project screenshots
- Add real links to your GitHub repositories and live demos
- Keep descriptions concise and engaging
- Update the content regularly as you complete new projects
- Test on different devices to ensure everything looks good

## Future Enhancements

You can add:
- Backend integration for the contact form
- Blog section
- Testimonials section
- Downloadable resume
- Dark/light theme toggle
- Multi-language support

Enjoy your new portfolio! 🚀


