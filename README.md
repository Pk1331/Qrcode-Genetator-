# QR Code Generator - Frontend

Next.js frontend for the QR Code Generator application. Built with React, Tailwind CSS, and integrated with FastAPI backend.

## Features

- 🎨 Modern, responsive UI with dark mode support
- ⚡ Real-time QR code generation
- 📱 Mobile-friendly design
- 🎯 Customizable QR code options (size, error correction)
- 💾 Download QR codes as PNG images
- ✨ Smooth animations and loading states
- 🔔 Success and error notifications

## Project Structure

```
frontend/
├── app/
│   ├── layout.js          # Root layout
│   ├── page.js            # Home page
│   └── globals.css        # Global styles
├── Components/
│   ├── QRCode/
│   │   ├── QRCodeGenerator.js  # Main container
│   │   ├── QRCodeInput.js      # Input form
│   │   └── QRCodeDisplay.js    # Display & download
│   └── UI/
│       ├── Button.js      # Reusable button
│       └── Input.js       # Reusable input
├── config/
│   └── api.js             # API configuration
├── utils/
│   └── api.js             # API utility functions
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Backend API running on http://localhost:8000

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. (Optional) Configure API URL:
   Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. Enter text, URL, or any data in the input field
2. Adjust size (100px - 1000px) using the slider
3. Select error correction level (L, M, Q, H)
4. Click "Generate QR Code"
5. Download the generated QR code as PNG

## Configuration

### API Configuration

Edit `config/api.js` or set environment variable:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Build for Production

```bash
npm run build
npm start
```

## Technologies

- **Next.js 16** - React framework
- **React 19** - UI library
- **Tailwind CSS 4** - Styling
- **Geist Font** - Typography

## Features in Detail

### QR Code Options

- **Size**: 100px to 1000px (adjustable via slider)
- **Error Correction**:
  - L (Low) - ~7% error correction
  - M (Medium) - ~15% error correction (default)
  - Q (Quartile) - ~25% error correction
  - H (High) - ~30% error correction

### User Experience

- Real-time validation
- Loading states with spinners
- Success/error notifications
- Hover effects on QR code for quick download
- Responsive design for all screen sizes
- Dark mode support

## API Integration

The frontend communicates with the FastAPI backend at `/api/generate-qr` endpoint. See `utils/api.js` for API utility functions.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
