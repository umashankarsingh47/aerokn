# IndoWings Clone - Next.js Website

## Overview
A clone of the IndoWings drone manufacturer website built with Next.js, TypeScript, and Tailwind CSS. The website showcases drone products, industry applications, and company information.

## Features
- **Hero Carousel**: Animated slider showcasing different drone products
- **Product Showcase**: Grid display of CyberOne, S-Series, and E-Series drones
- **About Section**: Company information with statistics
- **Industry Applications**: Interactive carousel for mapping, agriculture, fire fighting, etc.
- **Applications Grid**: Enterprise and Agriculture application highlights
- **Media Gallery**: Video thumbnails linking to YouTube content
- **News Section**: Latest blog posts and articles
- **Contact Form**: User inquiry form
- **Responsive Design**: Mobile-first approach with full responsiveness

## Project Structure
```
├── app/
│   ├── globals.css      # Global styles with Tailwind
│   ├── layout.tsx       # Root layout with Navbar & Footer
│   └── page.tsx         # Main homepage
├── components/
│   ├── Navbar.tsx       # Navigation with dropdowns
│   ├── Footer.tsx       # Footer with links
│   ├── Hero.tsx         # Hero carousel section
│   ├── Products.tsx     # Product cards grid
│   ├── About.tsx        # About company section
│   ├── Industries.tsx   # Industry applications carousel
│   ├── Applications.tsx # Enterprise/Agriculture cards
│   ├── MediaGallery.tsx # Video gallery
│   ├── News.tsx         # News/Blog section
│   └── Contact.tsx      # Contact form
├── next.config.js       # Next.js configuration
├── tailwind.config.ts   # Tailwind CSS configuration
├── tsconfig.json        # TypeScript configuration
└── postcss.config.js    # PostCSS configuration
```

## Tech Stack
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Lucide React (icons)

## Configuration
- Server runs on port 5000
- Uses Next.js Turbopack for development

## Styling
- Dark theme with primary red accent colors
- Gradient backgrounds
- Smooth animations and hover effects
- Mobile-responsive design

## Recent Changes
- December 2025: Created IndoWings clone with all major sections
