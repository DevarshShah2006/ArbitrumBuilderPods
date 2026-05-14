# Arbitrum Explorer - Web3 Educational Website

A comprehensive 4-page educational website exploring Web3 concepts, Layer 2 solutions, and blockchain fundamentals with interactive demonstrations.

## 🌐 Project Overview

This website provides an interactive learning experience for understanding Arbitrum, Ethereum Layer 2 scaling, and core blockchain concepts. Built entirely with HTML, CSS, and vanilla JavaScript, it demonstrates real-world Web3 applications without requiring any frameworks.

## 📄 Pages

### 1. Home / Landing Page (`index.html`)
- **Theme**: Arbitrum & Layer 2 Solutions
- **Sections**:
  - Hero section introducing Arbitrum's value proposition
  - Layer 2 explanation covering Ethereum's scaling challenges
  - Why Arbitrum exists and how it solves high gas fees
  - Real-world benefits: 95% lower fees and 10x faster transactions
  - Key features with visual cards

### 2. Concepts Page (`concepts.html`)
- **Purpose**: Visual comparison cards for Web3 fundamentals
- **Topics Covered**:
  - Web2 vs Web3 (centralized vs decentralized)
  - Ethereum vs Bitcoin (smart contracts vs digital currency)
  - Public Key vs Private Key (security fundamentals)
  - Blockchain vs Traditional Databases (immutability vs flexibility)
- **Layout**: Side-by-side comparison cards with color-coded sections

### 3. Live Prices Page (`prices.html`)
- **Purpose**: Real-time cryptocurrency price dashboard
- **Features**:
  - Fetches live data from CoinGecko API (no API key required)
  - Displays BTC, ETH, ARB, and SOL prices in USD
  - Shows 24-hour price change percentage
  - Green/red arrows indicating positive/negative movement
  - Refresh button for on-demand updates
- **API**: `https://api.coingecko.com/api/v3/simple/price`

### 4. Block Simulator Page (`simulator.html`)
- **Purpose**: Interactive blockchain mining demonstration
- **Features**:
  - Two connected blocks forming a chain
  - Mine blocks using proof-of-work (finding hash starting with "00")
  - Real SHA-256 hashing via Web Crypto API
  - Automatic nonce incrementing during mining
  - Chain validation - changing Block 1 breaks Block 2
  - Visual feedback for valid/invalid blocks
- **Key Insight**: Demonstrates blockchain immutability in action

## 🚀 Installation & Setup

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- No additional dependencies or installations required

### Running Locally

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/ArbitrumBuilderPods.git
   cd ArbitrumBuilderPods
   ```

2. **Open in browser**:
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Node.js (if you have http-server installed)
     npx http-server
     ```
   - Navigate to `http://localhost:8000`

3. **Navigate between pages**:
   - Use the navigation bar at the top to explore all four pages

## 📁 Project Structure

```
ArbitrumBuilderPods/
├── index.html          # Home/Landing page
├── concepts.html       # Web3 concepts comparison
├── prices.html         # Live crypto prices
├── simulator.html      # Block mining simulator
├── styles.css          # Unified stylesheet
├── prices.js           # Price fetching logic
├── simulator.js        # Mining simulation logic
└── README.md          # This file
```

## 🛠 Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Responsive design with Grid and Flexbox
- **JavaScript (ES6+)**: Async/await, Fetch API, Web Crypto API
- **CoinGecko API**: Real-time cryptocurrency data
- **SHA-256**: Cryptographic hashing for block simulation

## ✨ Features

- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ No external dependencies or frameworks
- ✅ Real-time API integration
- ✅ Interactive blockchain simulation
- ✅ Consistent navigation across all pages
- ✅ Modern gradient-based UI design
- ✅ Educational content with visual comparisons

## 🐛 Known Issues & Future Improvements

### Known Issues
- Mining simulation may be slow on older devices (CPU-intensive)
- CoinGecko API has rate limits (30 calls/minute for free tier)
- No error handling for offline scenarios

### Potential Improvements
- Add more cryptocurrencies to the price dashboard
- Implement local storage to cache prices
- Add more blocks to the simulator (3+ block chain)
- Include transaction visualization in blocks
- Add dark mode toggle
- Implement search functionality for crypto prices
- Add animated transitions between pages

## 👨‍💻 Author

**Devarsh**  
Arbitrum Builder Pods - Batch [Your Batch Name]

## 📝 License

This project is created for educational purposes as part of the Arbitrum Builder Pods assignment.

## 🙏 Acknowledgments

- Arbitrum Builder Pods program for the learning opportunity
- CoinGecko for providing free cryptocurrency API
- Web Crypto API for SHA-256 hashing capabilities

---

**Note**: This website was built with AI assistance as part of the assignment requirements to demonstrate practical Web3 concepts and modern web development practices.
