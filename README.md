# Zoyan Tech Academy Website

A modern, responsive website built with Next.js 14, React 18, and TypeScript for Zoyan Tech Academy - a professional training and development academy.

## 🚀 Features

- **Modern Design**: Clean, professional layout with responsive design
- **Next.js 14**: Latest version with App Router for optimal performance
- **TypeScript**: Type-safe development experience
- **Responsive**: Mobile-first design that works on all devices
- **Interactive Components**: Dynamic navigation, forms, and animations
- **SEO Optimized**: Built-in SEO optimization with Next.js

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (version 18 or higher)
- npm (comes with Node.js)

## 🛠️ Installation & Setup

### Step 1: Clone or navigate to the project directory
```bash
cd "c:\Users\u\Documents\zoyan-tech-academy"

# Or if using Git Bash / WSL / Linux paths:
cd /c/Users/u/Documents/zoyan-tech-academy
```

### Step 2: Install dependencies
```bash
# Standard bash/terminal command (works on Git Bash, WSL, Linux, macOS)
npm install

# For Windows PowerShell users (if execution policy is restricted)
powershell -ExecutionPolicy Bypass -Command "npm install"
```

*Note: This will install all required dependencies including styled-jsx for component styling.*

### Step 3: Start the development server
```bash
# Standard bash/terminal command (works on Git Bash, WSL, Linux, macOS)
npm run dev

# For Windows PowerShell users (if execution policy is restricted)
powershell -ExecutionPolicy Bypass -Command "npm run dev"
```

### Step 4: Open your browser
Navigate to [http://localhost:3000](http://localhost:3000) to view the website.

## 📁 Project Structure

```
zoyan-tech-academy/
├── app/
│   ├── components/
│   │   ├── Header.tsx          # Navigation header
│   │   ├── Hero.tsx            # Hero section
│   │   ├── About.tsx           # About section
│   │   ├── Services.tsx        # Services section
│   │   ├── Courses.tsx         # Courses section
│   │   ├── Contact.tsx         # Contact form
│   │   └── Footer.tsx          # Footer section
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── package.json                # Project dependencies
├── tsconfig.json               # TypeScript configuration
├── next.config.js              # Next.js configuration
└── README.md                   # This file
```

## 🎨 Sections Included

1. **Header**: Fixed navigation with mobile menu
2. **Hero**: Welcome section with call-to-action buttons
3. **About**: Academy information with statistics
4. **Services**: Training programs offered
5. **Courses**: Detailed course listings with pricing
6. **Contact**: Contact form and information
7. **Footer**: Links, social media, and company info

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Deployment

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically with zero configuration

### Deploy to Other Platforms
The built application is compatible with any hosting platform that supports Node.js:
- Netlify
- AWS
- Azure
- Google Cloud Platform
- DigitalOcean

## 🎯 Customization

### Colors and Styling
Edit the CSS variables in `app/globals.css`:
```css
:root {
  --primary-color: #2563eb;
  --secondary-color: #64748b;
  --accent-color: #f59e0b;
  /* ... other variables */
}
```

### Content
- Update company information in each component
- Modify course listings in `components/Courses.tsx`
- Change contact information in `components/Contact.tsx`
- Update social media links in `components/Footer.tsx`

### Add New Sections
1. Create a new component in `app/components/`
2. Import and add it to `app/page.tsx`
3. Style it using CSS-in-JS or global CSS

## 📱 Mobile Responsiveness

The website is fully responsive and tested on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🔧 Troubleshooting

### Development Server Not Starting
If `npm run dev` doesn't show the Next.js startup message:

1. **Check if you're in the correct directory:**
   ```bash
   pwd  # Should show: /c/Users/u/Documents/zoyan-tech-academy
   ls   # Should show: package.json, app/, node_modules/, etc.
   ```

2. **Stop any running process and restart:**
   ```bash
   # Press Ctrl+C to stop current process, then:
   npm run dev
   ```

3. **Clear Next.js cache and restart:**
   ```bash
   rm -rf .next
   npm run dev
   ```

4. **Check for build errors:**
   ```bash
   npm run build
   # If build fails, fix errors first, then:
   npm run dev
   ```

5. **Try with verbose output:**
   ```bash
   npm run dev --verbose
   ```

6. **Try alternative ports:**
   ```bash
   npm run dev -- --port 3001
   # or
   npm run dev -- --port 8080
   ```

### Common Issues and Solutions

**Issue: "Cannot find module" errors**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Issue: Permission errors on Windows**
```bash
# Run as administrator or use:
powershell -ExecutionPolicy Bypass -Command "npm run dev"
```

**Issue: Port 3000 already in use**
- Next.js will automatically use port 3001, 3002, etc.
- Or manually specify: `npm run dev -- --port 3001`

**Issue: Firewall blocking localhost**
- Check Windows Firewall settings
- Try: `http://127.0.0.1:3000` instead of `localhost:3000`

### Expected Startup Output
When `npm run dev` works correctly, you should see:
```bash
$ npm run dev
> zoyan-tech-academy@1.0.0 dev
> next dev

▲ Next.js 14.0.0
- Local:        http://localhost:3000
- Ready in 2.3s
```

### PowerShell Execution Policy Issues
If you encounter execution policy errors on Windows:
```bash
powershell -ExecutionPolicy Bypass -Command "your-npm-command-here"
```

### Port Already in Use
If port 3000 is busy, Next.js will automatically use the next available port (3001, 3002, etc.)

### TypeScript Errors
Run type checking:
```bash
npx tsc --noEmit
```

## 📞 Support

For questions or support, contact:
- Email: info@zoyantechacademy.com
- Phone: +1 (555) 123-4567

## 📄 License

© 2025 Zoyan Tech Academy. All rights reserved.
