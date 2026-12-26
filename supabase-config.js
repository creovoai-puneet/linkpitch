// LinkPitch Public Cloud & Multi-Cloud Storage Configuration (safe for frontend!)
// NEVER paste private secrets (Supabase service_role, Cloudinary API Secret, Razorpay Secret) here.
// All providers below offer FREE tiers with ZERO credit card required:
//   1. Supabase Storage (Primary): Project URL + anon public key + public bucket "creator-avatars"
//   2. Cloudinary (Backup #1): Cloud name + unsigned upload preset (auto-CDN & resize)
//   3. ImgBB (Backup #2): Optional free upload API key
window.LINKPITCH_CONFIG = {
  // Cloud Database + Primary Storage (Supabase)
  SUPABASE_URL: 'https://qsjkwsbdmbptxfppfuxj.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_cFF5jIOnLFfJpyvM1aB3uA_NzHChNJx',
  SUPABASE_AVATAR_BUCKET: 'creator-avatars',

  // Multi-Cloud Storage Backup #1 (Cloudinary — unsigned preset only!)
  CLOUDINARY_CLOUD_NAME: '',
  CLOUDINARY_UPLOAD_PRESET: '',

  // Multi-Cloud Storage Backup #2 (ImgBB — optional free backup)
  IMGBB_API_KEY: '',

  // Automatic failover order (tries next provider if one is unconfigured, full, or down)
  STORAGE_ORDER: ['supabase', 'cloudinary', 'imgbb'],

  // Direct Merchant UPI (India — LIVE, 0% fee)
  MERCHANT_UPI: 'takkar.puneet123-2@okicici',

  // India Auto-Checkout (Verified LIVE Razorpay.me page — enter ₹99 for Pro or ₹299 for Featured)
  RAZORPAY_LINK_PRO: 'https://razorpay.me/@puneet6573',
  RAZORPAY_LINK_FEATURED: 'https://razorpay.me/@puneet6573',

  // Worldwide Auto-Checkout (Lemon Squeezy / Dodo Payments / Gumroad / Paddle — Visa/Mastercard/Apple Pay)
  GLOBAL_CHECKOUT_PRO: '',
  GLOBAL_CHECKOUT_FEATURED: '',

  // Worldwide PayPal.me handle (without https://paypal.me/ — e.g. 'puneettakkar')
  PAYPAL_ME_HANDLE: '',
};
