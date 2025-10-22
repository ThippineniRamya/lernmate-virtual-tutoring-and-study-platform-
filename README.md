# LearnMate - Virtual Tutoring Platform

A comprehensive tutoring platform built with React and Node.js that connects students with expert tutors through video sessions, AI-powered chat, and resource sharing.

## Features

- 🎓 **User Management**: Separate interfaces for students and tutors
- 📹 **Video Sessions**: Real-time video calling with ZEGO Cloud integration
- 🤖 **AI Chat**: Intelligent tutoring assistant powered by Google GenAI
- 📚 **Resource Library**: Upload and share educational materials
- 📅 **Session Management**: Schedule and manage tutoring sessions
- 💬 **Real-time Chat**: Instant messaging between users
- 🎨 **Modern UI**: Beautiful, responsive design with Lottie animations

## Prerequisites

- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)
- ZEGO Cloud account (for video calling)

## Quick Start

### Option 1: Using the Batch Script (Windows)

1. Double-click `start-project.bat` to automatically install dependencies and start both servers.

### Option 2: Manual Setup

1. **Install Dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Or install individually
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. **Configure Environment**
   - The `backend/config.env` file is already configured with sample values
   - Update MongoDB URI with your own credentials if needed
   - Change the session secret for production use

3. **Start the Application**
   ```bash
   # Start both servers simultaneously
   npm run dev
   
   # Or start individually
   npm run backend    # Backend on http://localhost:5000
   npm run frontend   # Frontend on http://localhost:5173
   ```

## Project Structure

```
learnmate-main/
├── backend/                 # Node.js/Express backend
│   ├── config.env          # Environment configuration
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── middleware/         # Authentication middleware
│   └── utils/              # Database utilities
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── context/        # React context providers
│   │   └── assets/         # Static assets
│   └── public/             # Public assets
└── package.json            # Root package configuration
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Resources
- `GET /api/resources` - Get all resources
- `POST /api/resources` - Create new resource
- `PUT /api/resources/:id` - Update resource
- `DELETE /api/resources/:id` - Delete resource

### Sessions
- `GET /api/sessions` - Get user sessions
- `POST /api/sessions` - Create new session
- `PUT /api/sessions/:id` - Update session
- `DELETE /api/sessions/:id` - Cancel session

### Profiles
- `GET /api/profiles` - Get all profiles
- `GET /api/profiles/:id` - Get specific profile

## Configuration

### Backend Configuration (`backend/config.env`)
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/learnmate
SESSION_SECRET=your-super-secret-session-key
NODE_ENV=development
```

### Frontend Configuration
The frontend automatically connects to the backend at `http://localhost:5000`.

## Video Calling Setup

1. Sign up for a ZEGO Cloud account
2. Create a new project and get your App ID and App Sign
3. Update the video calling configuration in the frontend components

## Database

The application uses MongoDB with the following collections:
- `users` - User accounts and profiles
- `resources` - Educational materials
- `sessions` - Tutoring sessions

Sample data is automatically seeded when running in development mode.

## Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm run dev  # Vite development server
```

### Building for Production
```bash
# Build frontend
cd frontend && npm run build

# Start production backend
cd backend && npm start
```

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Verify your MongoDB URI in `config.env`
   - Ensure your IP is whitelisted in MongoDB Atlas
   - Check if the database name is correct

2. **Port Already in Use**
   - Change the PORT in `config.env` for backend
   - Update the frontend API URL accordingly

3. **Dependencies Not Installing**
   - Clear npm cache: `npm cache clean --force`
   - Delete `node_modules` and `package-lock.json`
   - Run `npm install` again

4. **Video Calling Not Working**
   - Verify ZEGO Cloud credentials
   - Check browser permissions for camera/microphone
   - Ensure HTTPS in production

### Getting Help

If you encounter issues:
1. Check the console for error messages
2. Verify all environment variables are set correctly
3. Ensure all dependencies are installed
4. Check MongoDB connection status

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For support and questions, please open an issue in the repository.

