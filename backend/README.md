# Tutoring Platform Backend

A complete Node.js/Express backend for a tutoring platform with session-based authentication, user management, profile management, session booking, and resource sharing.

## Features

- **Session-based Authentication** (no JWT)
- **User Management** (Students & Tutors)
- **Profile Management** with search and filtering
- **Session Booking & Management**
- **Resource Sharing** (Documents, Videos, Links, Quizzes)
- **Rating & Review System**
- **MongoDB Integration**
- **RESTful API Design**
- **Security Features** (Helmet, Rate Limiting, CORS)

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

## Installation

1. **Clone or navigate to the backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `config.env` and modify as needed:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/tutoring_platform
   SESSION_SECRET=your-super-secret-session-key-change-this-in-production
   NODE_ENV=development
   ```

4. **Start MongoDB**
   - Make sure MongoDB is running on your system
   - Or use MongoDB Atlas (cloud)

5. **Run the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user
- `POST /logout` - Logout user
- `GET /me` - Get current user
- `GET /check` - Check authentication status
- `PUT /profile` - Update user profile

### Profiles (`/api/profiles`)
- `GET /` - Get all profiles (filtered by role)
- `GET /:id` - Get profile by ID
- `GET /me/profile` - Get current user's profile
- `PUT /me/profile` - Update current user's profile
- `GET /subjects/list` - Get available subjects
- `GET /search/advanced` - Advanced profile search

### Sessions (`/api/sessions`)
- `POST /` - Create new session
- `GET /my-sessions` - Get user's sessions
- `GET /:id` - Get session by ID
- `PATCH /:id/status` - Update session status
- `POST /:id/review` - Add rating and review
- `DELETE /:id` - Cancel session
- `GET /upcoming/list` - Get upcoming sessions

### Resources (`/api/resources`)
- `GET /` - Get all resources
- `GET /:id` - Get resource by ID
- `POST /` - Create new resource (tutors only)
- `PUT /:id` - Update resource (owner only)
- `DELETE /:id` - Delete resource (owner only)
- `GET /my-resources/list` - Get user's resources
- `POST /:id/rate` - Rate resource
- `POST /:id/download` - Download resource
- `GET /stats/overview` - Get resource statistics

## Database Models

### User Model
- Authentication fields (email, password)
- Profile information (name, bio, subjects, etc.)
- Role-based fields (hourlyRate for tutors, grade for students)
- Rating and review system

### Session Model
- Session details (student, tutor, subject, timing)
- Status management (scheduled, in-progress, completed, cancelled)
- Rating and review system
- Payment tracking

### Resource Model
- Resource metadata (title, description, type, subject)
- File management (URL, filePath)
- Usage statistics (downloads, views)
- Rating and approval system

## Sample Data

The backend includes sample data for testing:
- 3 sample tutors with different subjects and ratings
- 3 sample students with different goals
- 4 sample educational resources

## Frontend Integration

To connect with your React frontend:

1. **Update CORS settings** in `server.js`:
   ```javascript
   app.use(cors({
     origin: 'http://localhost:5173', // Your React app URL
     credentials: true
   }));
   ```

2. **Use fetch with credentials** in your frontend:
   ```javascript
   fetch('http://localhost:5000/api/auth/login', {
     method: 'POST',
     credentials: 'include',
     headers: {
       'Content-Type': 'application/json'
     },
     body: JSON.stringify({ email, password })
   });
   ```

## Security Features

- **Session-based authentication** (no JWT tokens)
- **Password hashing** with bcrypt
- **Rate limiting** to prevent abuse
- **Helmet** for security headers
- **CORS** configuration
- **Input validation** and sanitization
- **Role-based access control**

## Error Handling

The API returns consistent error responses:
```json
{
  "error": "Error type",
  "message": "Human-readable error message"
}
```

## Development

### File Structure
```
backend/
├── models/          # Database models
├── routes/          # API routes
├── middleware/      # Custom middleware
├── utils/           # Utility functions
├── server.js        # Main server file
├── package.json     # Dependencies
└── config.env       # Environment variables
```

### Adding New Features
1. Create model in `models/`
2. Add routes in `routes/`
3. Update middleware if needed
4. Test with your frontend

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `config.env`

2. **CORS Errors**
   - Verify frontend URL in CORS configuration
   - Ensure `credentials: true` is set

3. **Session Issues**
   - Check session secret in `config.env`
   - Verify cookie settings

4. **Port Already in Use**
   - Change PORT in `config.env`
   - Kill existing process on port 5000

## Production Deployment

1. **Environment Variables**
   - Set `NODE_ENV=production`
   - Use strong session secret
   - Configure production MongoDB URI

2. **Security**
   - Enable HTTPS
   - Set secure cookies
   - Configure proper CORS origins

3. **Performance**
   - Use PM2 or similar process manager
   - Enable compression
   - Set up proper logging

## License

MIT License - feel free to use and modify as needed. 