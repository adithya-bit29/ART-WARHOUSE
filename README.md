# Art Warehouse - JSX Version

✅ **Successfully converted from TypeScript to JavaScript!**

This project has been fully converted from TypeScript (TSX) to JavaScript (JSX). All 75+ TypeScript files have been converted to JavaScript while maintaining full functionality.

## 📋 Conversion Summary

### Files Converted
- **75+ files** converted from `.tsx` → `.jsx` and `.ts` → `.js`
- All TypeScript-specific syntax removed
- Import paths updated throughout the project
- Configuration files converted to JavaScript

### What Was Changed

1. **Component Files (`.tsx` → `.jsx`)**
   - All React components
   - UI library components (shadcn/ui)
   - Page components
   - Custom hooks

2. **Utility Files (`.ts` → `.js`)**
   - Data files
   - Helper functions
   - Hook implementations

3. **TypeScript Syntax Removed:**
   - Type annotations (`: string`, `: number`, etc.)
   - Interfaces and type definitions
   - Generic type parameters (`<T>`)
   - Type imports (`import type`)
   - `as` type assertions
   - Return type annotations

4. **Configuration Files:**
   - ✅ `vite.config.js` (from `vite.config.ts`)
   - ✅ `tailwind.config.js` (from `tailwind.config.ts`)
   - ✅ `package.json` (TypeScript dependencies removed)
   - ✅ `index.html` (updated to reference `.jsx` files)
   - ❌ Removed: `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

The application will start at **http://localhost:8080**

### Build for Production

```bash
# Create optimized production build
npm run build
```

The build output will be in the `dist/` directory.

### Preview Production Build

```bash
# Preview the production build locally
npm run preview
```

## 📁 Project Structure

```
art-warehouse-jsx/
├── public/                 # Static assets
│   ├── favicon.ico
│   └── placeholder.svg
├── src/
│   ├── assets/            # Images and media
│   ├── components/        # React components
│   │   ├── ui/           # UI components (shadcn/ui) - ALL JSX
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── NavLink.jsx
│   │   └── WhatsAppButton.jsx
│   ├── data/             # Static data - ALL JS
│   │   ├── clients.js
│   │   ├── features.js
│   │   ├── gallery.js
│   │   ├── services.js
│   │   └── team.js
│   ├── hooks/            # Custom hooks - ALL JSX/JS
│   │   ├── use-mobile.jsx
│   │   └── use-toast.js
│   ├── lib/              # Utilities - ALL JS
│   │   └── utils.js
│   ├── pages/            # Page components - ALL JSX
│   │   ├── About.jsx
│   │   ├── Clients.jsx
│   │   ├── Contact.jsx
│   │   ├── Features.jsx
│   │   ├── Gallery.jsx
│   │   ├── Home.jsx
│   │   ├── Index.jsx
│   │   ├── NotFound.jsx
│   │   ├── Services.jsx
│   │   └── Team.jsx
│   ├── App.css           # App styles
│   ├── App.jsx           # Main App component
│   ├── index.css         # Global styles
│   └── main.jsx          # Application entry point
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🛠 Tech Stack

- **React 18.3** - UI library
- **Vite 5.4** - Build tool and dev server (lightning fast!)
- **React Router 6.30** - Client-side routing
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible UI components
- **Framer Motion 12** - Smooth animations
- **Lucide React** - Icon library
- **React Hook Form 7** - Form handling
- **TanStack Query 5** - Data fetching and caching

## ✨ Features

- ✅ Fully converted to JavaScript (JSX)
- ✅ Modern React with Hooks
- ✅ Responsive design
- ✅ Component-based architecture
- ✅ Smooth animations with Framer Motion
- ✅ Form validation
- ✅ Client-side routing
- ✅ UI components from shadcn/ui
- ✅ Tailwind CSS styling
- ✅ Fast development with Vite HMR

## 📦 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server on port 8080 |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build locally |

## 🔧 Development Notes

### No TypeScript Required
This project now runs entirely on JavaScript. You don't need:
- TypeScript compiler
- Type checking
- TypeScript IDE extensions

### Import Paths
All imports have been updated:
- `from './Component.tsx'` → `from './Component.jsx'`
- `from './utils.ts'` → `from './utils.js'`

### Code Quality
While TypeScript type checking has been removed, the code structure and logic remain identical. The application works exactly as it did with TypeScript.

## 🎨 Customization

### Tailwind Configuration
Edit `tailwind.config.js` to customize colors, fonts, spacing, etc.

### Vite Configuration  
Edit `vite.config.js` to modify build settings, plugins, or server options.

## 📝 Notes

- All JSX files maintain the same functionality as the original TSX files
- Component props and functionality are unchanged
- The project uses ES modules (`type: "module"` in `package.json`)
- Path aliases work with the `@` symbol (e.g., `@/components/ui/button`)

## 🐛 Troubleshooting

### Port Already in Use
If port 8080 is in use, you can change it in `vite.config.js`:

```javascript
export default defineConfig({
  server: {
    port: 3000, // Change to your preferred port
  },
  // ...
});
```

### Module Not Found
If you see import errors, ensure all file extensions in imports are `.jsx` or `.js` (not `.tsx` or `.ts`).

### Clear Cache
If you encounter issues, try:
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📄 License

This project follows the same license as the original repository.

## 🎉 Success!

Your Art Warehouse project is now fully converted to JavaScript and ready to run!

```bash
npm install && npm run dev
```

Enjoy coding in JSX! 🚀
