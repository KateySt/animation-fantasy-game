# Cinematic Scroll Experience

A production-ready, cinematic scroll-driven web experience built with React, GSAP, and Tailwind CSS. This project recreates the immersive feel of high-end studio websites using creative 2D visual techniques instead of 3D models.

## 🚀 Features

- **Cinematic Hero Section**: Full-screen intro with scroll-driven parallax, fade, and blur effects
- **Pinned Scroll Storytelling**: Multi-step narrative sections that pin and transition on scroll
- **Multi-Layer Parallax**: Depth through layered parallax effects with animated backgrounds
- **Canvas-Based Visuals**: Animated canvas replaces video for performant, scroll-synced visuals
- **Smooth Performance**: Optimized with GSAP ScrollTrigger, proper React lifecycle management, and will-change hints
- **Responsive Design**: Mobile-friendly with adaptive typography and touch-optimized interactions

## 🛠️ Tech Stack

- **Vite** - Fast build tool and dev server
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **GSAP 3.12+** - Professional animation library
- **ScrollTrigger** - Scroll-driven animations
- **Tailwind CSS** - Utility-first styling
- **Canvas API** - Custom animated visuals

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🏗️ Project Structure

```
├── src/
│   ├── components/
│   │   ├── HeroSection.tsx       # Full-screen cinematic intro
│   │   ├── PinnedSection.tsx     # Scroll-pinned storytelling
│   │   ├── ParallaxSection.tsx   # Multi-layer parallax effects
│   │   └── VideoSection.tsx      # Canvas-based animated visuals
│   ├── utils/
│   │   └── gsapConfig.ts         # GSAP configuration and utilities
│   ├── App.tsx                   # Main app component
│   ├── main.tsx                  # React entry point
│   └── index.css                 # Global styles and Tailwind
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## 🎨 Key Components

### HeroSection
- Initial load animations with staggered text reveals
- Scroll-driven parallax title movement
- Background blur and scale effects
- Animated particle effects

### PinnedSection
- Four-step scroll-pinned narrative
- Smooth transitions between story steps
- Dynamic background color transitions
- Progress indicators

### ParallaxSection
- Multiple parallax layers with different speeds
- Animated gradient backgrounds
- Geometric patterns and particle effects
- Sticky content with scroll-driven reveals

### VideoSection
- Canvas-based animated background (replaces video)
- HSL color cycling gradients
- Animated particles and wave effects
- Scroll-synced blur and scale effects

## ⚡ Performance Optimizations

- **GSAP Context**: Proper cleanup with `gsap.context()` to prevent memory leaks
- **Will-Change Hints**: Strategic use of `will-change` for transform and opacity
- **ScrollTrigger Scrub**: Smooth, performant scroll-driven animations
- **Canvas Optimization**: Efficient canvas rendering with requestAnimationFrame
- **Mobile Considerations**: Touch-friendly interactions and responsive breakpoints

## 🎯 Design Philosophy

This project demonstrates:
- **Cinematic storytelling** through scroll-driven narratives
- **Creative 2D solutions** that match 3D visual impact
- **Production-ready code** with proper TypeScript types and React patterns
- **Performance-first** approach with optimized animations
- **Scalable architecture** for easy extension and customization

## 📝 Customization

### Colors
Edit `tailwind.config.js` to customize the color palette.

### Animation Timing
Adjust durations and easings in `src/utils/gsapConfig.ts`.

### Content
Modify story steps in `PinnedSection.tsx` and text content in each component.

### Canvas Effects
Customize the animated visuals in `VideoSection.tsx` by modifying the canvas drawing code.

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is created for demonstration purposes. Feel free to use and modify as needed.

## 🙏 Credits

Inspired by high-end cinematic web experiences and built with modern web technologies.
