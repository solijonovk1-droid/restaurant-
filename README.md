# TableBook AI - Production Setup Guide

Welcome to **TableBook AI**, a premium restaurant discovery and reservation platform.

## 🚀 Tech Stack
- **Frontend**: Next.js 14, React, Tailwind CSS
- **State**: Zustand (with Persist middleware)
- **Backend**: Firebase Auth, Firestore, Storage
- **AI**: OpenAI API (GPT-3.5/4)
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 🛠️ Installation

1. **Clone and Install**:
```bash
npm install
```

2. **Environment Variables**:
Create a `.env.local` file and fill in your credentials from Firebase and OpenAI.
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

NEXT_PUBLIC_OPENAI_API_KEY=your_openai_key
```

3. **Firebase Setup**:
- Enable **Firestore** in your project console.
- Enable **Authentication** (Email/Password & Google).
- Create collections: `restaurants`, `menus`, `bookings`, `orders`, `users`.

4. **Run Development**:
```bash
npm run dev
```

## 📁 Project Structure

- `src/app`: Page routes and layouts (App Router).
- `src/components`: UI components (Atomic design).
- `src/hooks`: Custom React hooks for logic.
- `src/lib`: Configuration (Firebase, third-party libs).
- `src/services`: Business logic and data fetching.
- `src/store`: Global state management with Zustand.
- `src/types`: TypeScript interfaces.

## 🚀 Deployment (Vercel)

1. Push your code to GitHub.
2. Link your repository in Vercel.
3. Add the Environment Variables in the Vercel dashboard.
4. Deploy!

## 🧪 AI Recommender
The AI recommender uses OpenAI's Chat Completion API. Ensure your prompt includes restaurant context from your database for accurate suggestions.
