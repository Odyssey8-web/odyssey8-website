# Step-by-Step: Push Your Code to GitHub

## Prerequisites
- You need a GitHub account. If you don't have one, go to https://github.com and sign up (it's free).

---

## Step 1: Create a GitHub Repository

1. **Go to GitHub.com** and sign in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in:
   - **Repository name:** `odyssey8-website` (or any name you like)
   - **Description:** (optional) "Odyssey8 Travel Website"
   - **Visibility:** Choose **Public** (free) or **Private** (paid features)
   - **DO NOT** check "Initialize this repository with a README" (we already have code)
   - **DO NOT** add .gitignore or license (we'll use what's already there)
5. Click **"Create repository"**

**Important:** After creating, GitHub will show you a page with setup instructions. **Don't close this page yet** - you'll need the repository URL!

---

## Step 2: Open Terminal on Your Mac

1. Press `Command + Space` to open Spotlight
2. Type "Terminal" and press Enter
3. Terminal will open

---

## Step 3: Navigate to Your Project Folder

Copy and paste this command into Terminal:

```bash
cd "/Users/dhanotianaman/Downloads/Odyesses8-main"
```

Press Enter.

---

## Step 4: Initialize Git (if not already done)

Run these commands one by one:

```bash
git init
```

```bash
git add .
```

```bash
git commit -m "Initial commit - Odyssey8 travel website"
```

---

## Step 5: Connect to Your GitHub Repository

**Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name!**

For example, if your GitHub username is `johnsmith` and your repo is `odyssey8-website`, the URL would be:
`https://github.com/johnsmith/odyssey8-website.git`

Run this command (replace with YOUR repository URL):

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

**To find your repository URL:**
- Go back to the GitHub page where you created the repository
- Click the green **"Code"** button
- Copy the HTTPS URL (it looks like: `https://github.com/username/repo-name.git`)

---

## Step 6: Push Your Code to GitHub

```bash
git branch -M main
```

```bash
git push -u origin main
```

**Note:** If this is your first time pushing to GitHub, you might be asked to:
- Enter your GitHub username
- Enter your password (or use a Personal Access Token)

**If you need to create a Personal Access Token:**
1. Go to GitHub.com → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name like "Render Deployment"
4. Select scopes: check `repo` (full control of private repositories)
5. Click "Generate token"
6. Copy the token (you won't see it again!)
7. Use this token as your password when pushing

---

## Step 7: Verify It Worked

1. Go back to your GitHub repository page
2. Refresh the page
3. You should see all your files there! 🎉

---

## Troubleshooting

**"fatal: remote origin already exists"**
- Run: `git remote remove origin`
- Then run Step 5 again

**"Permission denied" or authentication errors**
- Make sure you're using a Personal Access Token (not your GitHub password)
- See instructions above for creating a token

**"Could not resolve hostname"**
- Check your internet connection
- Make sure the repository URL is correct

---

## Next Steps

Once your code is on GitHub, you can proceed to Step 2 in the DEPLOYMENT_GUIDE.md file:
- Sign up for Render.com
- Connect your GitHub account
- Deploy your site!

---

**Need help?** Let me know if you get stuck on any step!
