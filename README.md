# Yeka Woreda 08 Prosperity Party Website

A modern, bilingual (Amharic/English) political party website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🌐 **Bilingual Support**: Full Amharic and English translations
- 🎨 **Modern UI**: Animated gradient hero, interactive charts, and responsive design
- 📊 **Data Visualization**: Charts for member statistics, social media followers, and progress reports
- 👥 **Executive Profiles**: Showcase leadership team with social media links
- 📱 **Fully Responsive**: Mobile-first design that works on all devices
- 🔐 **Admin Dashboard**: Secure login with member management system
- ⚡ **Fast Performance**: Built with Next.js 14 for optimal speed

## Pages

1. **Home** - Hero section, statistics, executives, and social media
2. **About Us** - Vision, principles, and values
3. **Political** - Young Men Wing and Women Wing sections
4. **Organization** - Member statistics and charts
5. **Media** - Social media links and follower statistics
6. **Inspection** - Progress reports and activity tracking
7. **Contact** - Contact form and location information
8. **Login** - Admin authentication
9. **Admin Dashboard** - Member management and analytics

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Admin Access

- **Username**: admin
- **Password**: admin123

## Project Structure

```
Woreda08/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── admin/             # Admin dashboard
│   ├── contact/           # Contact page
│   ├── inspection/        # Inspection page
│   ├── login/             # Login page
│   ├── media/             # Media page
│   ├── organization/      # Organization page
│   ├── political/         # Political page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── CTASection.tsx
│   ├── ExecutivesSection.tsx
│   ├── Hero.tsx
│   ├── LanguageProvider.tsx
│   ├── Navbar.tsx
│   ├── SocialMediaSection.tsx
│   └── StatsSection.tsx
├── lib/                   # Utility functions and data
│   ├── data.ts           # Static data
│   ├── translations.ts   # Language translations
│   └── utils.ts          # Helper functions
└── public/               # Static assets

```

## Key Data

### Member Statistics
- Total Members: 6,971
- Men: 3,044
- Women: 3,927
- Families: 200

### Social Media Followers
- Facebook Amharic: 12,000
- TikTok: 3,022
- Facebook Tigrigna: 2,200
- And more...

## Customization

### Update Executive Information
Edit `lib/data.ts` to update executive profiles, social links, and statistics.

### Modify Translations
Edit `lib/translations.ts` to add or modify Amharic and English translations.

### Change Brand Colors
Edit `tailwind.config.ts` to customize the prosperity party colors.

## Build for Production

```bash
npm run build
npm start
```

## License

© 2024 Yeka Woreda 08 Prosperity Party. All rights reserved.
