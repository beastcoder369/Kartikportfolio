# Kartik's 3D Portfolio Website 🚀

A stunning 3D interactive portfolio website featuring a game-like experience with a 3D character (Kartik) and floating skill orbs.

## 🎮 Features

- **AI Portfolio Assistant**: Smart chatbot that answers questions about Kartik's resume and projects (Python Backend + OpenRouter)
- **Interactive 3D Home Page**: Main character with animations, clickable to wave
- **Floating Skill Orbs**: 33 technology skills orbiting in 3D space
- **Smooth Navigation**: Responsive navbar with smooth scrolling
- **Story-Driven About Section**: Timeline-based journey presentation
- **Projects Showcase**: Display of completed projects with GitHub/demo links
- **Upcoming Projects**: Preview of future work with progress indicators
- **Contact Section**: Multiple contact methods with interactive form
- **Premium Design**: Gradient backgrounds, glassmorphism, and smooth animations

## 🛠️ Tech Stack

- **Frontend**: React (TypeScript), Three.js, Tailwind CSS, Framer Motion
- **Backend**: Python (FastAPI), Uvicorn
- **Chat Engine**: OpenRouter (Google Gemini 2.0 Flash Lite)
- **Build Tool**: Vite

## 📦 Installation

#bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Development Server

The development server is currently running at:
**http://localhost:5173/**

Open this URL in your browser to see your portfolio!

## 📁 Project Structure

```
3d-portfolio/
├── src/
│   ├── components/
│   │   └── Navbar.jsx          # Navigation component
│   ├── pages/
│   │   ├── Home.jsx             # 3D home page with character
│   │   ├── About.jsx            # Story timeline
│   │   ├── Projects.jsx         # Project showcase
│   │   ├── UpcomingProjects.jsx # Future projects
│   │   └── Contact.jsx          # Contact information
│   ├── models/
│   │   ├── KartikCharacter.jsx  # 3D character model
│   │   └── Skills3D.jsx         # Floating skill orbs
│   ├── constants/
│   │   └── index.js             # All data (skills, projects, etc.)
│   ├── App.jsx                  # Main app component
│   ├── index.css                # Global styles
│   └── main.jsx                 # Entry point
├── public/                      # Static assets
├── index.html                   # HTML template
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
└── vite.config.js               # Vite configuration
```

## 🎨 Customization

### Update Your Information

Edit `src/constants/index.js` to update:
- Skills and technologies
- Contact information
- Work experience
- Projects
- Upcoming projects
- Your story/journey

### Modify Colors

Edit `tailwind.config.js` to change the color scheme.

### Adjust 3D Character

Modify `src/models/KartikCharacter.jsx` to customize the character appearance and animations.



1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Vite and deploy

Or use Vercel CLI:

```bash
npm install -g vercel
vercel
```

## 🎯 Browser Controls

- **Click** on Kartik character to make him wave
- **Drag** to rotate the 3D scene
- **Scroll** to zoom in/out
- **Scroll down** to navigate through sections

## 📝 Skills Included

Frontend: React.js, Next.js, Material UI, Daisy UI, Redux, Redux Toolkit
Backend: Node.js, Express.js, Django, Kafka
Databases: MongoDB, SQL, PostgreSQL, Redis
Cloud & DevOps: AWS (EC2, S3, Amplify, IAM), Docker, Nginx, PM2
ML & Data: Python, TensorFlow, Pandas, NumPy, Matplotlib
Tools: Git, GitHub, Git Bash, Jira, Linux

## 📧 Contact

- **Phone**: 7410155369 / 7448108940
- **Email**: kartikgame22code@gmail.com / kartikgame007pass@gmail.com
- **LinkedIn**: [Your LinkedIn]
- **GitHub**: [Your GitHub]
- **Instagram**: [Your Instagram]

## 📄 License

This project is open source and available under the MIT License.

---

Built with ❤️ by Kartik
