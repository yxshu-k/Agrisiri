# 🌾 AgriSiri - AI-Powered Agricultural Assistant

[![Next.js](https://img.shields.io/badge/Next.js-16.0.0-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.0-blue)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC)](https://tailwindcss.com/)

AgriSiri is a comprehensive AI-powered agricultural assistant designed to help farmers with precision farming. Built with modern web technologies, it provides real-time disease detection, weather intelligence, market insights, and government scheme information.

## ✨ Features

### 🦠 AI Disease Detection
- Upload leaf images for instant disease diagnosis
- AI-powered analysis with confidence scores
- Location-based pesticide shop recommendations
- Interactive map integration for nearby stores

### 🌤️ Weather Intelligence
- Crop health analysis based on weather conditions
- Real-time weather data integration
- Personalized farming recommendations
- Climate-based irrigation guidance

### 📊 Market Rates
- Live crop price tracking
- Market trend analysis
- Regional price variations
- Historical price data

### 🏛️ Government Schemes
- Comprehensive scheme database
- Direct links to official portals
- Subsidy and benefit information
- Easy access to farmer welfare programs

### 🤖 AI Assistant
- Voice-enabled conversational AI
- Multi-language support (English & Kannada)
- Text-to-speech functionality
- Contextual farming advice

### 🎨 Modern UI/UX
- Dark/Light theme support
- Responsive design for all devices
- Multi-language interface
- Smooth animations and transitions

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Modern web browser

### Installation

1. **Clone and navigate to the project directory:**
   ```bash
   cd c:\Lumynix\agri-main
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   ```
   http://localhost:3000
   ```

## 📱 Usage

### For Farmers
1. **Sign Up/Login** - Create your account to access all features
2. **Disease Detection** - Upload leaf photos to identify diseases and get treatment recommendations
3. **Weather Analysis** - Check crop health based on current weather conditions
4. **Market Prices** - Stay updated with current crop prices in your region
5. **Government Schemes** - Explore available subsidies and farmer welfare programs
6. **AI Assistant** - Get instant answers to farming questions in your preferred language

### Key Pages
- **Home** (`/`) - Welcome page with feature overview
- **Detect** (`/detect`) - AI-powered leaf disease detection
- **Weather** (`/weather`) - Crop health analysis
- **Market** (`/market`) - Live market rates
- **Schemes** (`/schemes`) - Government schemes
- **Assist** (`/assist`) - AI conversational assistant
- **Dashboard** (`/dashboard`) - Feature overview and navigation
- **Profile** (`/profile`) - User profile management

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 16.0.0 (App Router)
- **Language:** TypeScript 5.0
- **Styling:** Tailwind CSS 4.0
- **UI Components:** React 19.2.0
- **Fonts:** Geist Sans & Geist Mono

### Development Tools
- **Linting:** ESLint 9
- **Build Tool:** Next.js built-in
- **Package Manager:** npm

### Key Dependencies
- `react`: ^19.2.0
- `react-dom`: ^19.2.0
- `next`: 16.0.0
- `typescript`: ^5
- `@types/node`: ^20
- `@types/react`: ^19
- `@types/react-dom`: ^19
- `tailwindcss`: ^4
- `@tailwindcss/postcss`: ^4
- `eslint`: ^9
- `eslint-config-next`: 16.0.0

## 🌐 Multi-Language Support

AgriSiri supports two languages:
- **English** (en)
- **Kannada** (kn) - Regional language for Karnataka farmers

Language preference is automatically saved and persists across sessions.

## 🎨 Theme Support

- **Light Theme** - Clean, bright interface
- **Dark Theme** - Easy on eyes, power-saving
- Theme preference is remembered across sessions

## 📊 API Endpoints

### Disease Detection
```
POST /api/detect
```
- Accepts image files for disease analysis
- Returns disease label and confidence score
- Currently uses simulated results for demo

## 🔧 Development

### Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

### Project Structure
```
src/
├── app/
│   ├── api/           # API routes
│   ├── components/    # Reusable components
│   ├── globals.css    # Global styles
│   ├── layout.tsx     # Root layout
│   ├── page.tsx       # Home page
│   ├── providers.tsx  # Context providers
│   └── [feature]/     # Feature pages
public/                # Static assets
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built for farmers and agricultural communities
- Powered by modern web technologies
- Designed with accessibility and usability in mind

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation for common solutions

---

**Made with ❤️ for farmers worldwide**
