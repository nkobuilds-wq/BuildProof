# BuildProof - Deployment Guide

## Quick Deploy to Vercel

### Option 1: Double-Click Deployment (Easiest)

1. **First time setup** - Open terminal and run:
   ```
   vercel login
   ```
   This will open a browser to sign in (use GitHub, Google, or email).

2. **Deploy** - Double-click this file:
   ```
   deploy-vercel.bat
   ```

---

### Option 2: PowerShell Script

1. **First time setup**:
   ```
   vercel login
   ```

2. **Deploy**:
   ```
   .\deploy.ps1
   ```

---

## What These Scripts Do

1. Check Node.js is installed
2. Install project dependencies (npm install)
3. Deploy to Vercel production servers
4. Show you the live URL

---

## After Deployment

- Your app will be live at a URL like: `https://buildproof-xxxx.vercel.app`
- Access from ANY device, ANY WiFi, ANYWHERE
- Install as app on phone/tablet using browser "Add to Home Screen"

---

## Manage Your Deployment

- **Vercel Dashboard**: https://vercel.com/dashboard
- **View Logs**: vercel logs your-project-name
- **Redeploy**: Run the deploy script again

---

## Troubleshooting

### "vercel login" not working?
- Make sure you're in the buildproof folder
- Try: `cd buildproof` then `vercel login`

### Deployment fails?
1. Run `vercel login` first
2. Check your internet connection
3. Make sure Vercel is not having outages at status.vercel.com

### Forgot your Vercel account?
- Go to https://vercel.com and click "Login"
- You can use GitHub, Google, or email

---

## Need Help?

- Vercel Docs: https://vercel.com/docs
- BuildProof Support: (your support email)

---

**Your BuildProof app is ready to go live!** 🚀
