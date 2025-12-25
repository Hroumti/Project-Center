# Gym Landing Page

A modern, high-performance landing page for an offline-first desktop Gym Management System. Built with React, Tailwind CSS, and Framer Motion.

## Features

- **Modern Design**: Glassmorphism effects with Electric Blue accent color
- **Responsive**: Mobile-first design that works on all devices
- **Animations**: Smooth Framer Motion animations with accessibility support
- **Performance**: Optimized build with Vite
- **Code Quality**: ESLint and Prettier configured for consistent code style

## Tech Stack

- **React 19** - Modern React with functional components
- **Tailwind CSS 3.4** - Utility-first CSS framework with custom design tokens
- **Framer Motion 12** - Production-ready motion library
- **Lucide React** - Beautiful & consistent icon library
- **Vite 7** - Fast build tool and development server

## Development

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Code Quality

```bash
# Run ESLint
npm run lint

# Fix ESLint issues
npm run lint:fix

# Check Prettier formatting
npm run format:check

# Format code with Prettier
npm run format
```

## Design System

### Colors

- **Primary**: Electric Blue (#3b82f6)
- **Background**: Pure White (#ffffff)
- **Text Primary**: Charcoal (#1f2937)
- **Text Secondary**: Slate Gray (#64748b)

### Typography

- **Font Family**: Inter, Geist, system-ui
- **Hero**: 3.5rem (56px)
- **Section**: 2.25rem (36px)
- **Card**: 1.5rem (24px)
- **Body Large**: 1.125rem (18px)

### Components

- **Glass Cards**: Backdrop blur with transparency
- **Buttons**: Primary, secondary, and ghost variants
- **Animations**: Fade-in-up effects with staggered timing

## Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   ├── sections/     # Page sections
│   └── layout/       # Layout components
├── hooks/            # Custom React hooks
├── utils/            # Utility functions
└── App.jsx          # Main application component
```

## Accessibility

- Respects `prefers-reduced-motion` for animations
- Proper focus management and keyboard navigation
- WCAG 2.1 AA compliant color contrast
- Semantic HTML structure

## Performance

- Code splitting for optimal loading
- Optimized images and assets
- Hardware-accelerated animations
- Minimal bundle size with tree shaking