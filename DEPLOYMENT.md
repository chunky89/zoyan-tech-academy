# 🚀 Deploy Zoyan Tech Academy to Vercel

This guide will help you deploy your Next.js website to Vercel in just a few steps.

## 📋 Prerequisites

Before deploying, ensure you have:
- ✅ A GitHub account
- ✅ Your project working locally (`npm run dev`)
- ✅ All files committed to Git

## 🛠️ Step-by-Step Deployment Guide

### Step 1: Prepare Your Project for Deployment

1. **Test your build locally:**
   ```bash
   npm run build
   npm start
   ```
   *This ensures your project builds without errors*

2. **Create a `.gitignore` file** (if not exists):
   ```
   # Dependencies
   node_modules/
   
   # Next.js
   .next/
   out/
   
   # Environment variables
   .env.local
   .env.development.local
   .env.test.local
   .env.production.local
   
   # Logs
   npm-debug.log*
   yarn-debug.log*
   yarn-error.log*
   
   # OS
   .DS_Store
   Thumbs.db
   ```

### Step 2: Push to GitHub

1. **Initialize Git repository** (if not done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Zoyan Tech Academy website"
   ```

2. **Create a new repository on GitHub:**
   - Go to [GitHub.com](https://github.com)
   - Click "New repository" 
   - Name it: `zoyan-tech-academy`
   - Don't initialize with README (since you already have files)
   - Click "Create repository"

3. **Connect and push to GitHub:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/zoyan-tech-academy.git
   git branch -M main
   git push -u origin main
   ```

### Step 3: Deploy to Vercel

#### Option A: Deploy via Vercel Website (Recommended)

1. **Go to [Vercel.com](https://vercel.com)**

2. **Sign up/Login with GitHub**

3. **Click "New Project"**

4. **Import your repository:**
   - Find `zoyan-tech-academy` in the list
   - Click "Import"

5. **Configure your project:**
   - **Project Name:** `zoyan-tech-academy`
   - **Framework Preset:** Next.js (auto-detected)
   - **Root Directory:** `./` (default)
   - **Build Command:** `npm run build` (default)
   - **Output Directory:** `.next` (default)
   - **Install Command:** `npm install` (default)

6. **Click "Deploy"**

7. **Wait for deployment** (usually 1-2 minutes)

8. **Get your live URL:** `https://zoyan-tech-academy-yourname.vercel.app`

#### Option B: Deploy via Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy from your project directory:**
   ```bash
   cd "c:\Users\u\Documents\zoyan-tech-academy"
   vercel
   ```

4. **Follow the prompts:**
   - Link to existing project? `N`
   - Project name: `zoyan-tech-academy`
   - Directory: `./` (default)

### Step 4: Custom Domain (Optional)

1. **Buy a domain** (e.g., from Namecheap, GoDaddy)

2. **In Vercel Dashboard:**
   - Go to your project
   - Click "Domains" tab
   - Add your custom domain
   - Follow DNS setup instructions

## 🎯 Quick Deployment Commands

```bash
# 1. Build and test locally
npm run build && npm start

# 2. Commit and push to GitHub
git add .
git commit -m "Ready for deployment"
git push origin main

# 3. Deploy automatically (Vercel will detect the push)
# Or use CLI: vercel --prod
```

## 🔧 Deployment Configuration

### Environment Variables (if needed)

If you add environment variables later:

1. **In Vercel Dashboard:**
   - Go to Project Settings
   - Click "Environment Variables"
   - Add variables for Production, Preview, Development

2. **In your code:**
   ```javascript
   // Example usage
   const apiUrl = process.env.NEXT_PUBLIC_API_URL
   ```

### Custom Build Settings

Your `package.json` already has the correct scripts:
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  }
}
```

## 📱 Automatic Deployments

✅ **Every push to `main` branch** = Automatic deployment  
✅ **Pull requests** = Preview deployments  
✅ **Zero configuration** = Works out of the box  

## 🌍 Your Live Website

After deployment, your website will be available at:
- **Vercel URL:** `https://zoyan-tech-academy-username.vercel.app`
- **Custom Domain:** `https://yourdomain.com` (if configured)

## 📞 Support

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **GitHub Issues:** If deployment fails
- **Vercel Support:** Available in dashboard

---

## 🚀 Quick Start Summary

1. `npm run build` (test locally)
2. Push to GitHub
3. Connect GitHub to Vercel
4. Click Deploy
5. ✅ Your website is live!

**Estimated Time:** 5-10 minutes for first deployment
