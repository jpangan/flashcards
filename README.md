# Flashcards Web App

A modern, full-screen flashcards application built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## Features

- ✨ **Smooth Flip Animations** - Beautiful 3D card flip animations using Framer Motion
- 🎨 **Dark Mode** - Toggle between light and dark themes
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- ⌨️ **Keyboard Navigation** - Use arrow keys (← →) to navigate, Space/Enter to flip
- 👆 **Touch Gestures** - Swipe left/right on mobile to navigate cards
- 📊 **Progress Indicator** - See your current position (Card X of Y)
- 💾 **LocalStorage Persistence** - Your current card position is saved automatically
- 🎯 **Card Index Dots** - Quick navigation to any card with visual indicators

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
flashcards/
├── app/
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Main page with navigation logic
│   └── globals.css      # Global styles and Tailwind imports
├── components/
│   └── Flashcard.tsx    # Reusable flashcard component with flip animation
├── data/
│   └── flashcardsData.ts # Flashcard data array
├── package.json
├── tsconfig.json
├── tailwind.config.ts   # Tailwind configuration with custom animations
└── postcss.config.js
```

## Usage

- **Click/Tap the card** to flip it and reveal the answer
- **Use arrow keys** (← →) to navigate between cards
- **Press Space or Enter** to flip the current card
- **Swipe left/right** on mobile to navigate
- **Click the dots** at the bottom to jump to a specific card
- **Toggle dark mode** using the moon/sun icon in the top right

## Customization

### Adding More Flashcards

Edit `data/flashcardsData.ts` and add more objects to the `flashcards` array:

```typescript
export const flashcards: Flashcard[] = [
  { id: 1, question: "Your question?", answer: "Your answer!" },
  // Add more cards...
]
```

### Styling

The app uses Tailwind CSS for styling. Customize colors, animations, and layouts in:
- `tailwind.config.ts` - Tailwind configuration
- `app/globals.css` - Global styles and utility classes
- Component files - Component-specific styles

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for React
- **React Hooks** - State management (useState, useEffect, useCallback)

## Build for Production

```bash
npm run build
npm start
```

## Deployment

### Deploy to Vercel (Recommended)

The easiest way to deploy your Next.js app is using [Vercel](https://vercel.com):

1. **Install Vercel CLI** (optional):
```bash
npm i -g vercel
```

2. **Deploy via CLI**:
```bash
vercel
```

3. **Deploy via Vercel Dashboard**:
   - Push your code to GitHub, GitLab, or Bitbucket
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository
   - Vercel will automatically detect Next.js and configure the build settings
   - Click "Deploy"

### Deploy to Other Platforms

#### Netlify
1. Build command: `npm run build`
2. Publish directory: `.next`
3. Install command: `npm install`

#### Docker
Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Environment Variables

This project doesn't require any environment variables for basic functionality. If you add features that require them, create a `.env.local` file (not committed to git) and configure them in your deployment platform.

## License

MIT

