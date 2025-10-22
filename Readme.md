# 🥗 Plan Your Diet

## 📋 Overview

**Plan Your Diet** is a comprehensive diet management web application built with modern JavaScript and Machine Learning technologies. This intelligent system helps users achieve their health and fitness goals through personalized meal planning, nutritional tracking, and progress visualization. Whether you're aiming for weight loss, weight gain, muscle development, or maintaining a healthy lifestyle, this application provides the tools and insights you need.

**🌐 Live Demo**: [https://vyyqxlshxn3q4.mocha.app](https://vyyqxlshxn3q4.mocha.app)

---

## ✨ Features

### 🎯 **Goal-Based Diet Planning**
- **Weight Loss** - Caloric deficit planning with balanced nutrition
- **Weight Gain** - Healthy surplus with macro optimization
- **Muscle Gain** - High protein meal planning for muscle development
- **Maintenance** - Balanced diet for overall health
- **Custom Goals** - Define your own nutritional targets

### 🔐 **User Authentication**
- Secure login and registration system
- Personalized user profiles
- Data privacy and security
- Session management
- Password encryption

### 🍽️ **Daily Meal Management**
- **Meal Logging** - Add breakfast, lunch, dinner, and snacks
- **Food Database** - Extensive library of foods with nutritional information
- **Custom Meals** - Create and save your favorite meal combinations
- **Portion Control** - Adjust serving sizes with automatic recalculation
- **Meal History** - Track your eating patterns over time

### 📊 **Comprehensive Nutritional Tracking**
Real-time tracking of:
- **Calories** - Daily caloric intake monitoring
- **Protein** - Essential for muscle building and repair
- **Carbohydrates** - Energy management
- **Fats** - Healthy fat intake tracking
- **Fiber** - Digestive health monitoring
- **Micronutrients** - Vitamins and minerals tracking
- **Water Intake** - Hydration monitoring

### 📈 **Progress Visualization**
- **Interactive Charts** - Beautiful, responsive graphs powered by Chart.js
- **Weight Tracking** - Monitor your weight changes over time
- **Calorie Trends** - Daily, weekly, and monthly calorie analysis
- **Macro Distribution** - Pie charts showing protein/carb/fat ratios
- **Goal Progress** - Visual indicators of goal achievement
- **Historical Data** - Compare your progress across different time periods

### 🤖 **Machine Learning Features**
- **Smart Meal Recommendations** - ML-powered suggestions based on your preferences
- **Calorie Prediction** - Predict daily caloric needs using regression models
- **Pattern Recognition** - Identify eating patterns and habits
- **Goal Optimization** - Algorithms optimize meal plans for faster goal achievement
- **Nutrition Forecasting** - Predict future nutritional outcomes

### 📱 **Modern User Experience**
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Tailwind CSS Styling** - Modern, clean, and intuitive interface
- **Real-time Updates** - Instant feedback on nutritional data
- **Data Export** - Download your diet data for offline analysis
- **PWA Support** - Install as a progressive web app

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Modern web browser

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/plan-your-diet.git
cd plan-your-diet
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

4. **Build for production**
```bash
npm run build
```

5. **Preview production build**
```bash
npm run preview
```

6. **Open your browser**
```
Navigate to http://localhost:5173 (or the port shown in terminal)
```

---

## 💻 Usage Guide

### First Time Setup

1. **Access the Application**
   - Visit [https://vyyqxlshxn3q4.mocha.app](https://vyyqxlshxn3q4.mocha.app)
   - Or run locally on `http://localhost:5173`

2. **Create Your Account**
   - Click on "Sign Up" or "Register"
   - Enter your email and create a secure password
   - Complete your profile with personal details

3. **Set Your Profile**
   - Enter your age, height, and current weight
   - Select your activity level (sedentary, moderate, active, very active)
   - Choose your primary goal (weight loss, weight gain, muscle gain, maintenance)

4. **Define Your Goals**
   - Set your target weight or body composition
   - Define your timeline for achieving goals
   - Review recommended daily calorie and macro targets

### Daily Usage

1. **Log Your Meals**
   - Navigate to the "Add Meal" section
   - Search for foods in the database or create custom entries
   - Specify portion sizes and quantities
   - Save the meal to your daily log

2. **Track Your Progress**
   - View your dashboard for daily summaries
   - Check real-time updates on calories, protein, carbs, and fats
   - Monitor how close you are to your daily targets

3. **Visualize Your Journey**
   - Access the "Progress" section
   - View charts showing weight trends over time
   - Analyze your calorie intake patterns
   - Review macro distribution pie charts

4. **Get Recommendations**
   - Receive ML-powered meal suggestions
   - View optimized meal plans based on your goals
   - Discover new food combinations

---

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup structure
- **Tailwind CSS** - Utility-first CSS framework for modern styling
- **JavaScript (ES6+)** - Core application logic
- **PostCSS** - CSS processing and optimization
- **Vite** - Next-generation frontend build tool

### Machine Learning
- **TensorFlow.js** - ML model implementation
- **Custom ML Models** - For calorie prediction and meal recommendations

### Build & Development Tools
- **Vite** - Fast build tool and dev server
- **PostCSS** - CSS transformation
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - JavaScript linting (configured)
- **TypeScript Config** - Type checking support

### Data Management
- **Local Storage** - Client-side data persistence
- **JSON** - Data serialization format

---

## 📁 Project Structure

```
plan-your-diet/
├── src/                          # Source code directory
│   ├── components/               # Reusable UI components
│   ├── pages/                    # Application pages
│   ├── models/                   # ML models and algorithms
│   ├── services/                 # API and data services
│   ├── utils/                    # Utility functions
│   └── styles/                   # Additional stylesheets
├── migrations/                   # Database migrations (if applicable)
├── public/                       # Static assets
├── index.html                    # Main HTML entry point
├── package.json                  # Project dependencies and scripts
├── vite.config.ts               # Vite configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS configuration
├── tsconfig.json                # TypeScript configuration
├── tsconfig.app.json            # TypeScript app-specific config
├── tsconfig.node.json           # TypeScript Node.js config
├── tsconfig.worker.json         # TypeScript worker config
├── eslint.config.js             # ESLint configuration
├── wrangler.json                # Cloudflare Workers config
├── .gitignore                   # Git ignore rules
└── README.md                    # Project documentation
```

---

## 🔧 Configuration Files

### Vite Configuration (`vite.config.ts`)
- Build optimization settings
- Development server configuration
- Plugin configurations

### Tailwind Configuration (`tailwind.config.js`)
- Custom color schemes
- Responsive breakpoints
- Custom utility classes
- Plugin extensions

### PostCSS Configuration (`postcss.config.js`)
- Tailwind CSS processing
- CSS optimization
- Autoprefixer settings

### TypeScript Configurations
- **`tsconfig.json`** - Base TypeScript settings
- **`tsconfig.app.json`** - Application-specific settings
- **`tsconfig.node.json`** - Node.js environment settings
- **`tsconfig.worker.json`** - Web worker settings

---

## 📦 Available Scripts

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint

# Type checking
npm run type-check

# Deploy to production
npm run deploy
```

---

## 🌐 Deployment

The application is deployed on Cloudflare Pages and accessible at:
**[https://vyyqxlshxn3q4.mocha.app](https://vyyqxlshxn3q4.mocha.app)**

### Deploy Your Own Instance

1. **Build the project**
```bash
npm run build
```

2. **Deploy to Cloudflare Pages**
   - Connect your GitHub repository
   - Set build command: `npm run build`
   - Set output directory: `dist`
   - Deploy!

3. **Alternative Deployment Options**
   - Vercel
   - Netlify
   - GitHub Pages
   - Any static hosting service

---

## 🤝 Contributing

We welcome contributions from the community! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open a Pull Request**

### Development Guidelines
- Follow the existing code style
- Use ESLint configuration provided
- Write clear, descriptive commit messages
- Test your changes thoroughly
- Update documentation as needed

---

## 🐛 Bug Reports & Feature Requests

Found a bug or have an idea for improvement?

1. **Check existing issues** to avoid duplicates
2. **Open a new issue** with:
   - Clear description of the bug/feature
   - Steps to reproduce (for bugs)
   - Expected vs actual behavior
   - Screenshots if applicable
   - Your environment details (browser, OS, etc.)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors & Acknowledgments

### Project Team
- **Lead Developer** - Initial work and architecture
- **ML Engineer** - Machine learning model implementation
- **UI/UX Designer** - Interface design and user experience

### Technologies & Libraries
- Vite.js for blazing fast builds
- Tailwind CSS for modern styling
- TensorFlow.js for ML capabilities
- Chart.js for data visualization
- Cloudflare Pages for hosting

---

## 📞 Support & Contact

- **Live Demo**: [https://vyyqxlshxn3q4.mocha.app](https://vyyqxlshxn3q4.mocha.app)
- **Issues**: [GitHub Issues](https://github.com/yourusername/plan-your-diet/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/plan-your-diet/discussions)

---

## 🗺️ Roadmap

### Current Version (v1.0)
- ✅ User authentication
- ✅ Meal logging and tracking
- ✅ Nutritional calculations
- ✅ Progress visualization
- ✅ ML-powered recommendations

### Upcoming Features
- [ ] Mobile app (React Native)
- [ ] Social features (share meals, follow friends)
- [ ] Integration with fitness trackers
- [ ] Barcode scanning for food items
- [ ] Recipe database with step-by-step instructions
- [ ] Meal photo recognition using computer vision
- [ ] Nutritionist consultation feature
- [ ] Advanced ML models (deep learning)
- [ ] Multi-language support
- [ ] Dark mode theme

---

## 📊 Project Status

- **Status**: Active Development
- **Version**: 1.0.0
- **Last Updated**: October 22, 2025
- **Build Status**: Passing ✅
- **Deployment**: Live on Cloudflare Pages

---

<div align="center">

**Made with ❤️ for healthy living**

**Try it now**: [https://vyyqxlshxn3q4.mocha.app](https://vyyqxlshxn3q4.mocha.app)

[⬆ Back to Top](#-plan-your-diet)

</div>