# 📝 Task Management Web Application

A full-stack task management application built with the MERN stack (MongoDB, Express.js, React.js, Node.js). This application allows users to create, manage, and organize their tasks efficiently with features like authentication, filtering, sorting, and real-time search.

![Task Manager](https://img.shields.io/badge/Status-Live-success)
![React](https://img.shields.io/badge/React-18.x-blue)
![Node](https://img.shields.io/badge/Node-14+-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen)

---

## 🌐 Live Demo

- **Frontend Application**: [https://taskboard-by-prachi.vercel.app](https://taskboard-by-prachi.vercel.app)
- **Backend API**: [https://task-management-app-46gt.onrender.com](https://task-management-app-46gt.onrender.com)
- **GitHub Repository**: [https://github.com/Prachikarad/task-management-app](https://github.com/Prachikarad/task-management-app)

---

## ✨ Features

### 🔐 User Authentication
- Secure user registration and login
- JWT-based authentication
- Password encryption using bcrypt.js
- Protected routes for authenticated users only

### 📋 Task Management
- **Create** tasks with title, description, priority, status, and due date
- **Read** all tasks or individual task details
- **Update** task information and status
- **Delete** tasks with confirmation prompt
- Real-time status updates via dropdown selector

### 🔍 Advanced Functionality
- **Search**: Real-time search across task titles and descriptions
- **Filter**: Filter tasks by status (All, Pending, In Progress, Completed)
- **Sort**: Sort tasks by newest first, oldest first, due date, or priority
- **Toast Notifications**: User feedback for all actions

### 📱 User Interface
- Responsive design that works on desktop, tablet, and mobile
- Mobile-friendly navigation with hamburger menu
- Color-coded status badges (Yellow: Pending, Blue: In Progress, Green: Completed)
- Priority indicators (Low, Medium, High)
- Clean and intuitive interface using Tailwind CSS

---

## 🛠️ Technologies Used

### Frontend
- **React.js** - Component-based UI framework
- **React Router** - Client-side routing and navigation
- **Axios** - HTTP client for API requests
- **Tailwind CSS** - Utility-first CSS framework for styling
- **React Toastify** - Toast notifications for user feedback

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Token for authentication
- **bcrypt.js** - Password hashing and encryption
- **CORS** - Cross-Origin Resource Sharing middleware
- **dotenv** - Environment variable management

### Deployment
- **Vercel** - Frontend hosting
- **Render** - Backend hosting
- **MongoDB Atlas** - Cloud database service
- **GitHub** - Version control

---

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB installation)
- Git

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Prachikarad/task-management-app.git
cd task-management-app
```

### 2️⃣ Backend Setup

```bash
# Install dependencies
npm install

# Create .env file in root directory
# Add the following environment variables:
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000

# Start the backend server
npm run dev
```

The backend API will be running at `http://localhost:5000`

### 3️⃣ Frontend Setup

```bash
# Navigate to client folder
cd client

# Install dependencies
npm install

# Create .env file in client directory (optional for local development)
REACT_APP_API_URL=http://localhost:5000/api

# Start the frontend development server
npm start
```

The application will open at `http://localhost:3000`

---

## 📡 API Endpoints

### Authentication Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | Yes |

### Task Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/tasks` | Get all tasks for logged-in user | Yes |
| GET | `/api/tasks/:id` | Get a specific task | Yes |
| POST | `/api/tasks` | Create a new task | Yes |
| PUT | `/api/tasks/:id` | Update a task | Yes |
| DELETE | `/api/tasks/:id` | Delete a task | Yes |

### Example API Request

**Register User:**
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Create Task:**
```bash
POST /api/tasks
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "title": "Complete project documentation",
  "description": "Write comprehensive README and project report",
  "status": "pending",
  "priority": "high",
  "dueDate": "2024-02-15"
}
```

---

## 📂 Project Structure

```
task-management-app/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── authController.js     # Authentication logic
│   └── taskController.js     # Task CRUD operations
├── middleware/
│   └── authMiddleware.js     # JWT verification
├── models/
│   ├── User.js              # User schema
│   └── Task.js              # Task schema
├── routes/
│   ├── userRoutes.js        # Auth routes
│   └── taskRoutes.js        # Task routes
├── client/                  # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── TaskItem.js
│   │   │   └── TaskForm.js
│   │   ├── pages/
│   │   │   ├── HomePage.js
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   └── TaskPage.js
│   │   ├── services/
│   │   │   └── taskService.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── .env.example
├── .gitignore
├── server.js               # Express server
├── package.json
└── README.md
```

---

## 🎥 Demo Video

**[Watch Demo Video](#)** *(Add your demo video link here)*

The demo video includes:
- User registration and login
- Creating tasks with different priorities and statuses
- Searching and filtering tasks
- Sorting tasks by different criteria
- Updating task status
- Editing and deleting tasks
- Mobile responsiveness demonstration

---

## 🐛 Known Issues & Solutions

### Issue: CORS Error
**Solution**: Ensure backend CORS is configured to allow requests from your frontend URL.

### Issue: JWT Token Expired
**Solution**: Login again to get a new token. Tokens expire after 30 days.

### Issue: MongoDB Connection Failed
**Solution**: Check your MongoDB Atlas connection string and ensure IP whitelist includes `0.0.0.0/0`.

---

## 🚀 Deployment

### Frontend (Vercel)
1. Connect GitHub repository to Vercel
2. Set root directory to `client`
3. Add environment variable: `REACT_APP_API_URL`
4. Deploy

### Backend (Render)
1. Connect GitHub repository to Render
2. Set build command: `npm install`
3. Set start command: `node server.js`
4. Add environment variables: `MONGO_URI`, `JWT_SECRET`, `PORT`
5. Deploy

---

## 🔮 Future Enhancements

- [ ] User roles and permissions (Admin panel)
- [ ] Email notifications for task reminders
- [ ] Drag-and-drop task organization
- [ ] Dark mode theme
- [ ] Task categories and tags
- [ ] Progress tracking dashboard with analytics
- [ ] File attachments for tasks
- [ ] Collaborative task sharing
- [ ] Calendar view for tasks
- [ ] Export tasks to CSV/PDF

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Developer

**Prachi Dilip Karad**

- GitHub: [@Prachikarad](https://github.com/Prachikarad)
- Email: karadprachi10@gmail.com
- LinkedIn: [Add your LinkedIn profile]

---

## 🙏 Acknowledgments

- Thanks to all open-source libraries and frameworks used in this project
- Special thanks to the MERN stack community for excellent documentation
- Inspired by modern task management applications like Trello and Asana

---

## 📞 Support

If you encounter any issues or have questions, please:
1. Check the [Issues](https://github.com/Prachikarad/task-management-app/issues) page
2. Create a new issue with detailed information
3. Contact via email: karadprachi10@gmail.com

---

**⭐ If you found this project helpful, please give it a star!**

---

*Last Updated: January 2026*