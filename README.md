# Digital Marketing Agency Website

A modern, responsive React website for a digital marketing agency built with Vite and TailwindCSS.

## 🚀 Features

- **Modern Design**: Clean, professional design based on the provided Figma design
- **Responsive Layout**: Mobile-first design that works on all devices
- **Interactive Components**: Dynamic testimonials slider, expandable process steps
- **Professional Sections**:
  - Hero section with navigation and call-to-action
  - Services showcase with animated cards
  - Step-by-step working process
  - Client testimonials carousel
  - Contact information and newsletter subscription

## 🛠️ Tech Stack

- **React 18** - Modern React with functional components and hooks
- **Vite** - Fast build tool and development server
- **TailwindCSS** - Utility-first CSS framework
- **Space Grotesk** - Modern font family from Google Fonts

## 📁 Project Structure

```
src/
├── components/
│   ├── Hero.jsx          # Hero section with navigation
│   ├── Services.jsx      # Services showcase
│   ├── Process.jsx       # Working process steps
│   ├── Testimonials.jsx  # Client testimonials
│   └── Footer.jsx        # Footer with contact info
├── App.jsx               # Main app component
├── main.jsx             # App entry point
└── index.css            # Global styles with TailwindCSS
```

## 🎨 Design System

### Colors
- **Primary Green**: `#B9FF66` - Brand color for highlights and CTAs
- **Dark**: `#191A23` - Primary text and dark backgrounds
- **Grey**: `#F3F3F3` - Light backgrounds and cards

### Typography
- **Font Family**: Space Grotesk (Google Fonts)
- **Headings**: Bold, large sizes for impact
- **Body Text**: Clear, readable sizing with proper line height

## 🚀 Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

## 📱 Responsive Design

The website is fully responsive with mobile-first approach, flexible grid layouts, and touch-friendly interactions.

## 🎯 Key Sections

- **Hero**: Brand navigation, compelling headline, CTA, client logos
- **Services**: Six interactive service cards with hover effects
- **Process**: Six-step expandable process breakdown
- **Testimonials**: Client testimonial carousel with navigation
- **Footer**: Contact info, links, newsletter subscription

Built with ❤️ using React, Vite, and TailwindCSS+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
