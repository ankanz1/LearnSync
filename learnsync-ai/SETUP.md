# LearnSync AI - Setup Guide

This guide will help you set up all the required services and configurations to run LearnSync AI.

---

## 📋 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- A Supabase account (free tier)
- A Hugging Face account (free tier)
- A Resend account (free tier)
- A Google Cloud account (for OAuth)

---

## 🚀 Quick Start

### 1. Supabase Setup (Database & Auth)

#### Create Project
1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Choose organization and region (pick closest to you)
4. Set a strong database password
5. Wait for project to be created (~2 minutes)

#### Get API Keys
1. Go to **Settings** → **API**
2. Copy these values:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY` ⚠️ Keep this secret!

#### Run Database Migration
1. Go to **SQL Editor** in Supabase dashboard
2. Click "New Query"
3. Copy the entire contents of `supabase-schema.sql`
4. Paste into the editor
5. Click "Run" (bottom right)
6. Verify success: Check **Table Editor** → you should see 5 tables:
   - profiles
   - roadmaps
   - step_progress
   - project_submissions
   - ai_content_cache

#### Configure Email Provider (Resend)
1. Go to **Authentication** → **Providers** → **Email**
2. Enable "Enable Email Provider"
3. Under "SMTP Settings":
   - Enable "Use Custom SMTP"
   - SMTP Host: `smtp.resend.com`
   - SMTP Port: `587`
   - SMTP User: `resend`
   - SMTP Password: (your Resend API key - see step 3)
4. Save changes

---

### 2. Google OAuth Setup

#### Create OAuth Credentials
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Go to **APIs & Services** → **Credentials**
4. Click **Create Credentials** → **OAuth 2.0 Client ID**
5. Configure consent screen if prompted:
   - User Type: External
   - App name: LearnSync AI
   - User support email: your email
   - Developer contact: your email
6. Application type: **Web application**
7. Name: LearnSync AI
8. Authorized redirect URIs:
   - `http://localhost:3000/auth/callback` (for development)
   - Add production URL later when deployed
9. Click **Create**
10. Copy **Client ID** and **Client Secret**

#### Enable in Supabase
1. Go to Supabase → **Authentication** → **Providers**
2. Find **Google** and enable it
3. Paste your **Client ID** and **Client Secret**
4. Save changes

---

### 3. Resend Setup (Email)

1. Go to [resend.com](https://resend.com)
2. Sign up for free account
3. Go to **API Keys**
4. Click **Create API Key**
5. Name: LearnSync AI
6. Permission: Full Access
7. Copy the API key → `RESEND_API_KEY`

#### Verify Domain (Optional but Recommended)
1. Go to **Domains**
2. Click **Add Domain**
3. Enter your domain
4. Add the DNS records shown
5. Wait for verification

---

### 4. Hugging Face Setup (AI)

1. Go to [huggingface.co](https://huggingface.co)
2. Sign up for free account
3. Go to **Settings** → **Access Tokens**
4. Click **New token**
5. Name: LearnSync AI
6. Role: **Read**
7. Click **Generate**
8. Copy the token → `HUGGINGFACE_TOKEN`

#### Test the Model
1. Go to [Mistral-7B-Instruct](https://huggingface.co/mistralai/Mistral-7B-Instruct-v0.3)
2. Try the inference API on the right side
3. Verify it works with your token

---

### 5. Update Environment Variables

Open `.env.local` in your project and update with your actual values:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# Hugging Face
HUGGINGFACE_TOKEN=hf_your_token_here

# Resend
RESEND_API_KEY=re_your_api_key_here

# Google OAuth
GOOGLE_CLIENT_ID=your_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_client_secret_here
```

⚠️ **Important**: Never commit `.env.local` to Git! It's already in `.gitignore`.

---

### 6. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## ✅ Verification Checklist

### Test Landing Page
- [ ] Landing page loads at http://localhost:3000
- [ ] Dark theme is applied correctly
- [ ] "Get Started" button links to /signup

### Test Sign Up
- [ ] Navigate to http://localhost:3000/signup
- [ ] Fill out form with valid email and password
- [ ] Click "Create account"
- [ ] Check email for verification link
- [ ] Click verification link
- [ ] Should redirect to login page

### Test Login
- [ ] Navigate to http://localhost:3000/login
- [ ] Enter email and password
- [ ] Click "Log in"
- [ ] Should redirect to /onboarding (first time) or /dashboard

### Test Google OAuth
- [ ] Click "Continue with Google" on signup or login
- [ ] Select Google account
- [ ] Should redirect to /onboarding or /dashboard
- [ ] Check Supabase → **Table Editor** → **profiles** → verify row created

### Test Protected Routes
- [ ] Log out
- [ ] Try to access http://localhost:3000/dashboard
- [ ] Should redirect to /login
- [ ] Log in
- [ ] Should be able to access /dashboard

### Test Database
1. Go to Supabase → **Table Editor**
2. Check **profiles** table:
   - [ ] Your profile row exists
   - [ ] display_name is set
   - [ ] onboarding_complete is false
3. All RLS policies working (you can only see your own data)

---

## 🐛 Troubleshooting

### "Invalid API key" error
- Double-check your Supabase keys in `.env.local`
- Make sure you copied the full key (they're long!)
- Restart dev server after changing `.env.local`

### Google OAuth not working
- Verify redirect URI matches exactly: `http://localhost:3000/auth/callback`
- Check that OAuth consent screen is configured
- Make sure Google provider is enabled in Supabase

### Email verification not received
- Check spam folder
- Verify Resend SMTP is configured in Supabase
- Check Resend dashboard for delivery logs
- For development, you can disable email verification in Supabase → **Authentication** → **Email Auth**

### Database tables not created
- Re-run the SQL migration in Supabase SQL Editor
- Check for error messages in the SQL Editor
- Verify you have the UUID extension enabled

### HF API errors
- Verify your token is valid at huggingface.co
- Check that you have "Read" permission
- The free tier has rate limits - wait a minute and try again

---

## 📚 Next Steps

After setup is complete:

1. **Test the auth flow** completely
2. **Verify database** is working
3. **Continue to Day 3** - Landing page polish and HF integration testing
4. **Start Day 4** - Build onboarding flow

---

## 🔐 Security Notes

- ✅ Never commit `.env.local` to version control
- ✅ Use `SUPABASE_SERVICE_ROLE_KEY` only in server-side code
- ✅ Keep all API keys secret
- ✅ Enable RLS on all Supabase tables (already done in migration)
- ✅ Use HTTPS in production
- ✅ Rotate keys if they're ever exposed

---

## 💰 Cost Estimate

All services have generous free tiers:

| Service | Free Tier | Sufficient For |
|---------|-----------|----------------|
| Supabase | 500MB DB, 2GB bandwidth | ~1,000 users |
| Hugging Face | Rate-limited API | Development + testing |
| Resend | 3,000 emails/month | ~1,000 signups |
| Google OAuth | Unlimited | ∞ |
| Vercel (later) | 100GB bandwidth | ~10,000 users |

**Total monthly cost for MVP: $0** 🎉

---

## 📞 Support

If you encounter issues:

1. Check the error message carefully
2. Review this setup guide
3. Check Supabase logs: **Logs** → **API Logs**
4. Check browser console for errors
5. Verify all environment variables are set correctly

---

## ✨ You're Ready!

Once all verification steps pass, you're ready to continue development! 🚀

Next: Continue with Day 3-4 to build the onboarding flow and AI roadmap generation.
