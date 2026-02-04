# ASN IP Blocker

A modern Next.js application to retrieve IP address ranges (prefixes) from Autonomous System Numbers using the **BGPView API** (free, no API key required).

![ASN IP Blocker](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=for-the-badge&logo=tailwindcss)

## ✨ Features

- 🔍 **ASN Lookup**: Enter any AS number to get its IP prefixes
- 📋 **Copy to Clipboard**: Click any IP to copy it instantly
- 📥 **Export Options**: Download data as JSON or CSV
- 🎨 **Premium UI**: Modern glassmorphism design with dark theme
- ⚡ **Free API**: Uses BGPView - no API key needed!
- 📱 **Responsive**: Works on desktop, tablet, and mobile
- 🌈 **Animated**: Smooth transitions and loading states

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- **No API key required!** (BGPView is free)

### Installation

1. **Navigate to the project**:
   ```bash
   cd E:\asnblocker
   ```

2. **Install dependencies** (already done):
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open browser**:
   - Navigate to [http://localhost:3001](http://localhost:3001)

## 📖 Usage

1. Enter an AS Number (e.g., `AS15169` or `15169`)
2. Click "Get IP Prefixes"
3. View IPv4 and IPv6 prefixes
4. Click any prefix to copy it
5. Export data as JSON or CSV

### Example AS Numbers

- **AS15169** - Google LLC
- **AS13335** - Cloudflare Inc.
- **AS8075** - Microsoft Corporation
- **AS16509** - Amazon.com Inc.

## 🏗️ Project Structure

```
asnblocker/
├── app/
│   ├── api/asn/route.ts      # API route handler (BGPView)
│   ├── components/
│   │   └── IpList.tsx         # Results display component
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Main page
├── types/
│   └── ipinfo.ts              # TypeScript types
└── package.json               # Dependencies
```

## 🎨 Design

- **Glassmorphism**: Frosted glass effect cards
- **Dark Theme**: Modern dark color scheme
- **Gradients**: Vibrant indigo, purple, and pink
- **Animations**: Smooth fade-in and hover effects
- **Typography**: Inter font from Google Fonts

## 🔧 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **API**: BGPView API (free, no key required)
- **Fonts**: Inter (Google Fonts)

## 📝 API Integration

The application uses the **BGPView API** endpoints:

### ASN Information
```
GET https://api.bgpview.io/asn/{asn}
```

### IP Prefixes
```
GET https://api.bgpview.io/asn/{asn}/prefixes
```

**Benefits**:
- ✅ Completely free
- ✅ No API key required
- ✅ No rate limits for reasonable use
- ✅ Comprehensive BGP data

## 🛠️ Development

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Lint Code

```bash
npm run lint
```

## 🔄 Migration from IPInfo

This project was originally built for IPInfo API but has been migrated to BGPView API because:
- IPInfo's ASN endpoint requires a paid plan
- BGPView provides the same data for free
- No API key configuration needed

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- [BGPView](https://bgpview.io) for the free ASN API
- [Next.js](https://nextjs.org) for the framework
- [Tailwind CSS](https://tailwindcss.com) for styling utilities

## 📞 Support

For issues or questions about the BGPView API, visit [bgpview.io](https://bgpview.io).

---

**Built with ❤️ using Next.js and BGPView API**
