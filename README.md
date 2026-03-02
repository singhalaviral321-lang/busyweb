# Busyweb V0 (MVP) 🚀

**Zero-friction website generator for Indian MSMEs.**

Busyweb is a mobile-first Progressive Web App (PWA) designed to help local business owners (Kirana stores, Hardware shops, etc.) launch a professional digital storefront in under 60 seconds using AI.

## ✨ Key Features

- **Zero-Friction Onboarding**: No manual typing for business names or categories. Just upload a photo of your shop board and rate card.
- **AI-Powered Categorization**: Uses Google Gemini 1.5 Flash to automatically detect shop types (Kirana, Hardware, etc.) and optimize the storefront.
- **Self-Learning Engine**: A Firestore-based feedback loop (RAG) that learns from user corrections to improve categorization accuracy.
- **Sharmaji WhatsApp Flow**: Specialized "Order on WhatsApp" integration for neighborly general stores, generating pre-filled order messages.
- **Dynamic Pricing**: Support for discounts (₹~~100~~ ₹80) and "🔥 FREE TRIAL" badges for zero-priced items.
- **Premium Mobile Experience**: High-contrast UI optimized for all devices (including high-brightness Moto Edge displays).
- **Payment Gate**: Integrated annual subscription flow (₹499/year) with mock UPI checkout.

## 🛠️ Tech Stack

- **Frontend**: Next.js 14+ (App Router), Tailwind CSS, Framer Motion, Lucide React.
- **Backend/Database**: Firebase Authentication (Phone OTP), Firestore.
- **AI Engine**: Google Gemini API (`@google/generative-ai`).
- **PWA**: Mobile-optimized viewport (390x844) with standalone manifest settings.

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18+ 
- A Firebase Project
- A Google Gemini API Key

### 2. Environment Variables
Create a `.env.local` file in the root directory and add the following:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# AI Engine
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key
```

### 3. Installation
```bash
npm install
```

### 4. Run Development Server
```bash
npm run dev
```
The app will be available at `http://localhost:3000`.

## 📂 Project Structure

- `src/app`: Next.js App Router and page definitions.
- `src/components`: Reusable UI components (Button, Storefront, etc.).
- `src/lib`: Core logic for Firebase, Firestore, and AI utilities.
- `firebase.rules`: Security rules for Firestore.

## 📜 License
MIT
