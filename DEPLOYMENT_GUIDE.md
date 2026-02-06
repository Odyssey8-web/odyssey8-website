# Step-by-Step Guide to Deploy on Render

## Prerequisites
- A GitHub account (free)
- Your project code ready
- Your Firebase API key (if you have one)

---

## Method 1: Deploy as Static Site (Recommended - Easiest)

### Step 1: Create a GitHub Account & Repository

1. **If you don't have GitHub:**
   - Go to https://github.com and sign up (it's free)

2. **Create a new repository:**
   - Click the "+" icon in the top right → "New repository"
   - Name it something like `odyssey8-website`
   - Make it **Public** (free on Render) or **Private** (paid)
   - **Don't** initialize with README, .gitignore, or license
   - Click "Create repository"

### Step 2: Upload Your Code to GitHub

**Option A: Using GitHub Desktop (Easiest for beginners)**
1. Download GitHub Desktop: https://desktop.github.com
2. Install and sign in with your GitHub account
3. Click "File" → "Add Local Repository"
4. Click "Choose" and select your project folder: `/Users/dhanotianaman/Downloads/Odyesses8-main`
5. Click "Publish repository" and select your GitHub account
6. Choose the repository you created
7. Click "Publish repository"

**Option B: Using Terminal (if you're comfortable)**
```bash
cd "/Users/dhanotianaman/Downloads/Odyesses8-main"
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```
(Replace YOUR_USERNAME and YOUR_REPO_NAME with your actual GitHub username and repository name)

### Step 3: Create Render Account

1. Go to https://render.com
2. Click "Get Started for Free"
3. Sign up using your GitHub account (recommended - easier connection)
   - Or sign up with email if you prefer

### Step 4: Connect GitHub to Render

1. After signing up, Render will ask to connect to GitHub
2. Click "Connect GitHub" or "Authorize Render"
3. You may need to authorize Render to access your repositories
4. Select the repositories you want to deploy (or "All repositories")

### Step 5: Create a New Static Site

1. In Render dashboard, click **"New +"** button (top right)
2. Select **"Static Site"** from the dropdown

### Step 6: Connect Your Repository

1. Click **"Connect account"** if you haven't already
2. Find and select your repository from the list
3. Click **"Connect"**

### Step 7: Configure Your Static Site

Fill in these settings:

- **Name:** `odyssey8` (or any name you like)
- **Branch:** `main` (or `master` if that's your branch)
- **Root Directory:** Leave empty (or `./` if required)
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`

### Step 8: Add Environment Variables

1. Scroll down to **"Environment Variables"** section
2. Click **"Add Environment Variable"**
3. Add:
   - **Key:** `VITE_API_KEY`
   - **Value:** Your Firebase API key (if you have one)
   - Click **"Add"**

**Note:** If you don't have a Firebase API key yet, you can skip this and add it later. Some features might not work until you add it.

### Step 9: Deploy!

1. Scroll down and click **"Create Static Site"**
2. Render will start building your site (this takes 2-5 minutes)
3. You'll see a build log showing the progress
4. Once it says "Live", your site is deployed! 🎉

### Step 10: Get Your Website URL

1. After deployment, you'll see a URL like: `https://odyssey8.onrender.com`
2. Click on it to visit your live website!
3. You can also customize the URL in settings if you want

---

## Method 2: Deploy as Web Service (Alternative)

If Method 1 doesn't work, you can deploy as a Web Service:

1. Follow Steps 1-4 from Method 1
2. Click **"New +"** → **"Web Service"**
3. Connect your repository
4. Configure:
   - **Name:** `odyssey8`
   - **Environment:** `Node`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm run preview` (or use a static server)
5. Add environment variables (same as Step 8)
6. Click **"Create Web Service"**

---

## After Deployment

### Updating Your Site
- Every time you push code to GitHub, Render will automatically rebuild and redeploy your site
- You can also manually trigger a deploy from the Render dashboard

### Custom Domain (Optional)
- In your Render dashboard, go to your service
- Click "Settings" → "Custom Domains"
- Add your domain name (you'll need to configure DNS settings)

### Monitoring
- Check the "Logs" tab to see build logs and any errors
- Check "Events" to see deployment history

---

## Troubleshooting

**Build fails?**
- Check the build logs in Render dashboard
- Make sure all dependencies are in `package.json`
- Ensure Node.js version is compatible (Render uses Node 18+ by default)

**Site works but Firebase doesn't?**
- Make sure `VITE_API_KEY` environment variable is set correctly
- Check that the variable name matches exactly (case-sensitive)

**Need help?**
- Render has great documentation: https://render.com/docs
- Check Render community forum for common issues

---

## Quick Checklist

- [ ] GitHub account created
- [ ] Code pushed to GitHub repository
- [ ] Render account created
- [ ] GitHub connected to Render
- [ ] Static Site created and configured
- [ ] Environment variables added
- [ ] Site deployed successfully
- [ ] Website URL working

---

**Congratulations! Your website is now live on the internet! 🚀**
