<h1 align="center">✨ TalentSphere - Full-Stack Interview Platform ✨</h1>

![Demo App](/frontend/public/screenshot-for-readme.png)

<p align="center">
  <strong>The ultimate platform for collaborative coding interviews and pair programming</strong>
</p>

<p align="center">
  <a href="https://github.com/Niteshagarwal01/TalentSphere">
    <img src="https://img.shields.io/github/stars/Niteshagarwal01/TalentSphere?style=social" alt="GitHub Stars">
  </a>
  <a href="https://github.com/Niteshagarwal01/TalentSphere/network/members">
    <img src="https://img.shields.io/github/forks/Niteshagarwal01/TalentSphere?style=social" alt="GitHub Forks">
  </a>
  <a href="https://github.com/Niteshagarwal01/TalentSphere/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/Niteshagarwal01/TalentSphere" alt="License">
  </a>
</p>

## ✨ Highlights

- 🧑‍💻 **VSCode-Powered Code Editor** - Monaco Editor with syntax highlighting
- 🔐 **Authentication via Clerk** - Secure user management with auto-creation
- 🎥 **1-on-1 Video Interview Rooms** - HD video calls powered by Stream
- 📚 **100+ Coding Problems** - Dynamic problem loading from API
- 🧭 **Dashboard with Live Stats** - Track sessions, performance, and progress
- 🔊 **Mic & Camera Toggle, Screen Sharing & Recording** - Full video controls
- 💬 **Real-time Chat Messaging** - Collaborate with your partner
- ⚙️ **Secure Code Execution** - Run code in isolated Piston environment
- 🎯 **Auto Feedback** - Success / Fail based on test cases
- 🎉 **Confetti on Success** - Celebrate your wins!
- 🧩 **Practice Problems Page** - Solo coding mode for practice
- 🔒 **Room Locking** - Allows only 2 participants per session
- 🧠 **Background Jobs with Inngest** - Async task processing
- 🧰 **REST API** - Built with Node.js & Express
- ⚡ **TanStack Query** - Smart data fetching & caching
- 🎨 **Modern UI** - DaisyUI + TailwindCSS with dark theme
- 🚀 **Easy Deployment** - Ready for production

---

## 🚀 Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Build tool
- **TailwindCSCSS 4** - Styling
- **DaisyUI** - Component library
- **Monaco Editor** - Code editor
- **TanStack Query** - Data fetching
- **Clerk** - Authentication
- **Stream Video SDK** - Video calls
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Clerk Express** - Auth middleware
- **Stream Node SDK** - Video infrastructure
- **Inngest** - Background jobs
- **Piston API** - Code execution

---

## 🧪 .env Setup

### Backend (`/backend`)

```bash
PORT=3000
NODE_ENV=development

DB_URL=your_mongodb_connection_url

INNGEST_EVENT_KEY=your_inngest_event_key
INNGEST_SIGNING_KEY=your_inngest_signing_key

STREAM_API_KEY=your_stream_api_key
STREAM_API_SECRET=your_stream_api_secret

CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

CLIENT_URL=http://localhost:5173
```

### Frontend (`/frontend`)

```bash
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

VITE_API_URL=http://localhost:3000/api

VITE_STREAM_API_KEY=your_stream_api_key
```

---

## 🔧 Installation & Setup

### Prerequisites
- Node.js 18+ installed
- MongoDB Atlas account (or local MongoDB)
- Clerk account for authentication
- Stream account for video calls
- Inngest account (optional, for background jobs)

### 1. Clone the Repository
```bash
git clone https://github.com/Niteshagarwal01/TalentSphere.git
cd TalentSphere
```

### 2. Install Dependencies
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. Configure Environment Variables
Create `.env` files in both `backend` and `frontend` directories using the examples above.

### 4. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:3000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:5173`

### 5. Access the Application
Open your browser and navigate to `http://localhost:5173`

---

## 📖 Features Overview

### 🎯 Practice Problems
- Browse 100+ coding problems
- Filter by difficulty (Easy, Medium, Hard)
- Multiple language support (JavaScript, Python, Java)
- Run and test your code instantly

### 👥 Interview Sessions
- Create 1-on-1 coding sessions
- Real-time code collaboration
- HD video and audio calls
- Screen sharing and recording
- Live chat messaging

### 📊 Dashboard
- View active sessions
- Track your coding history
- Monitor performance metrics
- Quick session creation

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Author

**Nitesh Agarwal**
- GitHub: [@Niteshagarwal01](https://github.com/Niteshagarwal01)

---

## ⭐ Show Your Support

Give a ⭐️ if this project helped you!
