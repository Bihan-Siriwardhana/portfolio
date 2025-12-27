# Bihan Siriwardhana - Portfolio Website

A modern, responsive portfolio website built with React.js and Tailwind CSS, showcasing full-stack development skills and projects.

## 🚀 Features

- **Modern Design**: Clean, minimal, and professional layout
- **Responsive**: Mobile-first design that works on all devices
- **Dark Mode**: Toggle between light and dark themes
- **Smooth Animations**: Subtle hover effects and scroll animations
- **Performance Optimized**: Fast loading and optimized for SEO
- **Accessible**: Built with accessibility best practices

## 🛠️ Tech Stack

- **Frontend**: React.js 18
- **Styling**: Tailwind CSS 3
- **Build Tool**: Create React App
- **Deployment**: Vercel/Netlify/AWS ready

## 📁 Project Structure

```
portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Hero.js
│   │   ├── About.js
│   │   ├── Skills.js
│   │   ├── Projects.js
│   │   ├── Experience.js
│   │   ├── Achievements.js
│   │   └── Contact.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🌐 Deployment Options

### 1. Vercel (Recommended)

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### 2. Netlify

1. Build the project: `npm run build`
2. Drag and drop the `build` folder to Netlify
3. Or connect your GitHub repository

### 3. AWS S3 + CloudFront

1. Build the project: `npm run build`
2. Upload `build` folder contents to S3 bucket
3. Configure CloudFront distribution
4. Set up custom domain (optional)

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to change the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#eff6ff',
        500: '#3b82f6',
        600: '#2563eb',
        700: '#1d4ed8',
      }
    }
  }
}
```

### Content
Update the content in each component file:
- Personal information in `Hero.js`
- Skills in `Skills.js`
- Projects in `Projects.js`
- Experience in `Experience.js`
- Contact information in `Contact.js`

### Animations
Modify animations in `tailwind.config.js` and `index.css`.

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance
- Screen reader friendly

## 🔧 Performance Optimizations

- Lazy loading for images
- Optimized bundle size
- Efficient CSS with Tailwind's purge
- Minimal JavaScript footprint

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Contact

- **Email**: bihan.siriwardhana@example.com
- **LinkedIn**: [linkedin.com/in/bihan-siriwardhana](https://linkedin.com/in/bihan-siriwardhana)
- **GitHub**: [github.com/bihan-siriwardhana](https://github.com/bihan-siriwardhana)

---

Built with ❤️ by Bihan Siriwardhana