# 🖤 LANORE - Luxury E-Commerce Platform

> **"Luxury you live in"**

A premium, modern lifestyle clothing brand e-commerce platform built with Next.js, featuring editorial design, full shopping cart functionality, and a sophisticated user experience.

[![Next.js](https://img.shields.io/badge/Next.js-16.1-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

## ✨ Features

### 🛍️ E-Commerce Functionality
- **Product Catalog** - 12+ curated products across 4 collections
- **Product Detail Pages** - Image gallery, size/color selection, related products
- **Shopping Cart** - Persistent cart with local storage
- **Multi-Step Checkout** - Professional 4-step flow (Cart → Shipping → Payment → Confirmation)
- **Wishlist System** - Save favorite items
- **Quick Add** - Modal for fast product selection

### 🎨 Premium Design
- **Editorial Aesthetic** - Museum-quality layout with sophisticated typography
- **Custom Design System** - Comprehensive CSS variables for brand consistency
- **Responsive Design** - Mobile-first approach, works on all devices
- **Smooth Animations** - Framer Motion for premium interactions
- **Premium Color Palette** - Bone White, Warm Sand, Charcoal Black, Olive Grey

### 🏗️ Technical Features
- **Next.js 16** with App Router
- **TypeScript** throughout for type safety
- **Zustand** state management
- **Supabase Ready** - Pre-configured database schema
- **Payment Integration** - Paystack setup included
- **SEO Optimized** - Proper meta tags, semantic HTML

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/winnidebz1/LANORE.git

# Navigate to project
cd LANORE

# Install dependencies
npm install

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your application.

## 📁 Project Structure

```
elanore-store/
├── public/
│   ├── images/          # Hero and brand images
│   ├── products/        # Product images
│   └── categories/      # Collection images
├── src/
│   ├── app/
│   │   ├── globals.css           # Design system
│   │   ├── layout.tsx            # Root layout
│   │   ├── page.tsx              # Homepage
│   │   ├── checkout/             # Checkout flow
│   │   └── product/[slug]/       # Dynamic product pages
│   ├── components/
│   │   ├── Navigation.tsx        # Header navigation
│   │   ├── Cart.tsx             # Shopping cart
│   │   └── Footer.tsx           # Site footer
│   └── lib/
│       ├── store.ts             # Zustand state management
│       ├── supabase.ts          # Database client & types
│       ├── products.ts          # Product catalog
│       └── utils.ts             # Helper functions
└── package.json
```

## 🎨 Brand Identity

### LANORE Brand Concept
LANORE is a modern lifestyle clothing brand built around **quiet confidence, movement, and everyday luxury**.

**Brand Positioning**: "Luxury you live in"

**Collections**:
1. **Signature Essentials** - Premium basics and timeless staples
2. **Urban Tailored** - Smart casual pieces for work and events
3. **Lounge & Travel** - Comfort-first travel essentials
4. **Limited Drops** - Exclusive seasonal releases

### Color Palette
- **Bone White** `#F5F1E8`
- **Warm Sand** `#E8DCC8`
- **Charcoal Black** `#2B2B2B`
- **Olive Grey** `#6B7068`
- **Soft Mocha** `#9B8B7E`

### Typography
- **Headings**: Playfair Display (Editorial serif)
- **Body**: Inter (Clean sans-serif)

## ⚙️ Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Payment Configuration
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=your_paystack_public_key
PAYSTACK_SECRET_KEY=your_paystack_secret_key

# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 🗄️ Database Setup

The project includes TypeScript interfaces for Supabase. Create these tables in your Supabase project:

### Tables
- `products` - Product catalog
- `cart_items` - Shopping cart entries
- `orders` - Customer orders
- `order_items` - Order line items
- `users` - Customer accounts
- `wishlist` - Saved items
- `reviews` - Product reviews

See `src/lib/supabase.ts` for complete schema definitions.

## 🚢 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to production
vercel --prod
```

### Environment Variables on Vercel
Add all variables from `.env.local` to your Vercel project settings.

## 📝 Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
```

## 🛠️ Built With

- **[Next.js](https://nextjs.org/)** - React framework
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[Zustand](https://zustand-demo.pmnd.rs/)** - State management
- **[Supabase](https://supabase.com/)** - Backend & database
- **[Framer Motion](https://www.framer.com/motion/)** - Animations
- **[React Hot Toast](https://react-hot-toast.com/)** - Notifications

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Design inspired by luxury fashion brands emphasizing quiet luxury
- Typography: Google Fonts (Playfair Display, Inter)
- Built with modern web technologies for optimal performance

## 📧 Contact

For questions or support, please contact the development team.

---

**LANORE** - *Designed for those who move quietly but confidently*
