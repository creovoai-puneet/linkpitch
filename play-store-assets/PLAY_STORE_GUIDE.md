# LinkPitch — Google Play Store Release Kit (`v1.0.1`, `versionCode 2`)

> **Important Honesty Note:** Google Play requires you to upload the `.aab` inside your own signed-in Play Console (`Ghaintyaar5@gmail.com`). All assets, policy-safe app build, privacy policy, screenshots, and copy below are ready to paste/upload directly.

## 1. App Identity (Exact Values)
- **Developer / Legal Name:** `Puneet`
- **Package Name:** `com.linkpitch.app`
- **Version:** `1.0.1` (`versionCode: 2` — Play-policy-safe: external web UPI/Razorpay checkout disabled inside the Play Store app!)
- **App Name (max 30 chars):** `LinkPitch: Creator Media Kit`
- **Category:** `Business` (or `Social`)
- **Tags:** `Social media`, `Creator tools`, `Marketing`, `Business`
- **Privacy Policy URL:** `https://creovoai-puneet.github.io/linkpitch/privacy.html`
- **Website:** `https://creovoai-puneet.github.io/linkpitch/`
- **Support Email:** `Ghaintyaar5@gmail.com`

## 2. Store Listing Copy (Copy-Paste Ready)
- **Short Description (max 80 chars):**
  `Free creator bio-link, media kit, reel rate card & direct brand collab hub`
- **Full Description:**
```text
LinkPitch is a free creator bio-link, media kit, and direct brand sponsorship hub developed by Puneet. Build a clean, shareable creator rate card in 60 seconds, showcase your followers, engagement rate, and Reel/Story/YouTube rates, and connect directly with authentic brands worldwide.

Key Features:
• Free Media Kit & Bio-Link Builder with live mobile preview
• Real profile photo upload (auto-compressed for fast loading)
• Shareable #@handle link for Instagram, YouTube & X bios
• Discover creators by niche and country
• Open Brand Sponsorship Campaigns board
• Authentic reviews & zero tolerance for fake followers, bots, or spam
• Native pull-to-refresh, offline retry screen, and photo picker

Data & Privacy:
Published profiles, uploaded photos, campaigns, booking requests, and reviews are stored securely in Supabase Cloud with Row Level Security (private booking inquiries and payment references are not publicly readable). Sample showcase profiles are clearly labeled SAMPLE until real creators join.

To edit or delete any published data, email Ghaintyaar5@gmail.com.
```

## 3. Ready Visual & Promo Assets (Exact Play Store Sizes)
- **App Icon (`512×512` PNG):** `play-store-assets/icon-512x512.png`
- **Feature Graphic (`1024×500` PNG):** `play-store-assets/feature-graphic-1024x500.png`
- **Phone Screenshots (`1080×1920` PNG — 5 real natural screens):**
  1. `play-store-assets/screenshots/01_discover_home.png`
  2. `play-store-assets/screenshots/02_creator_directory.png`
  3. `play-store-assets/screenshots/03_media_kit_modal.png`
  4. `play-store-assets/screenshots/04_create_media_kit.png`
  5. `play-store-assets/screenshots/05_brand_campaigns.png`
- **Promo / Social Media Assets:**
  - Instagram Square Banner (`1080×1080`): `promo/linkpitch_ig_banner_1080x1080.png`
  - YouTube Thumbnail (`1280×720`): `promo/linkpitch_youtube_thumb_1280x720.png`
  - Vertical Promo Reel (`1080×1920`, 15s MP4 + music): `promo/linkpitch_promo_reel.mp4`

## 4. Accurate App Content & Data Safety Answers
- **Ads:** `No, my app does not contain ads`
- **Target Audience:** `18 and over`
- **Content Rating (IARC):** Business/Social utility — no violence, gambling, sexual content, or profanity.
- **User-generated content:** `Yes` (creators publish Media Kits, brands post campaigns, users leave reviews). Zero-tolerance fake-follower/spam policy stated in `privacy.html` and email moderation contact `Ghaintyaar5@gmail.com`.
- **Data Safety (Accurate for Supabase Cloud!):**
  - Data collected & shared: `Yes` (data is collected when users submit forms; **not sold or shared for advertising**).
  - Types collected (Optional / User-provided):
    - **Personal info:** Name, Email address / Contact info (for published creator collab contact & booking inquiries)
    - **Photos and videos:** Profile photo (optional upload to `creator-avatars`)
    - **User-generated content / App info:** Bio, niche, city/country, rates, campaign briefs, reviews
  - Encrypted in transit: **`Yes`** (HTTPS to GitHub Pages & Supabase)
  - Users can request data deletion: **`Yes`** (`mailto:Ghaintyaar5@gmail.com`, URL `https://creovoai-puneet.github.io/linkpitch/privacy.html`)

## 5. Upload Steps in Google Play Console
1. Play Console → **Create app** → Name: `LinkPitch: Creator Media Kit` | Type: `App` | `Free`.
2. Download the signed **`linkpitch-play-store-aab` (`1.0.1`, `versionCode 2`)** from GitHub Actions (`Build LinkPitch Android (APK + AAB)`).
3. Upload assets above to **Main store listing** (Icon + Feature Graphic + 5 real screenshots).
4. Complete **App content** (Privacy policy, Ads = No, Content rating, Target age 18+, Data safety above).
5. **Closed testing → Alpha** → Upload `.aab` → Release notes:
   ```xml
   <en-US>
   Initial Play Store release of LinkPitch: real Supabase cloud profiles, photo uploads, clean creator Media Kits, brand campaigns board, pull-to-refresh, and offline retry.
   </en-US>
   ```
6. Recruit **12 opted-in testers × 14 continuous days** (same rule as personal Google Play accounts) → Apply for Production!
