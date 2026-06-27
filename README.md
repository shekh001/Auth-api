# 🔐 JWT Authentication API

Secure Login & Signup system built with **Node.js, Express.js, MongoDB, JWT, and bcrypt**.

## 📂 Folder Structure
```
auth-api/
├── config/
│   ├── db.js          # MongoDB connection
│   └── jwt.js         # JWT generate/verify helpers
├── controllers/
│   └── authController.js
├── middleware/
│   └── authMiddleware.js   # Protects routes via JWT
├── models/
│   └── User.js         # Mongoose schema + bcrypt hook
├── routes/
│   └── authRoutes.js
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

## ⚙️ Features
- Signup with name, email, password
- Email uniqueness check
- Password validation (min 6 chars) + bcrypt hashing (10 salt rounds)
- Login returns Access Token (short-lived) + Refresh Token (long-lived)
- Protected routes using JWT middleware
- Token expiration handling
- Refresh token endpoint to get a new access token
- Logout that instantly invalidates all previously issued tokens (via `tokenVersion`)
- CORS configured
- Centralized error handling

## 🛠 Tech Stack
Node.js, Express.js, MongoDB (Mongoose), JWT (jsonwebtoken), bcryptjs, cors, dotenv, validator

## 🚀 Setup Instructions

1. **Clone & install dependencies**
   ```bash
   git clone <your-repo-url>
   cd auth-api
   npm install
   ```

2. **Create your `.env` file** (copy from `.env.example`)
   ```bash
   cp .env.example .env
   ```
   Fill in your own values:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/auth_db
   JWT_SECRET=your_super_secret_key_change_this
   JWT_EXPIRES_IN=15m
   JWT_REFRESH_SECRET=your_super_secret_refresh_key_change_this
   JWT_REFRESH_EXPIRES_IN=7d
   CLIENT_URL=http://localhost:3000
   ```
   > Tip: You can use [MongoDB Atlas](https://www.mongodb.com/atlas) free cluster instead of local MongoDB.

3. **Run the server**
   ```bash
   npm run dev      # with nodemon (auto-restart)
   # or
   npm start
   ```
   Server runs at `http://localhost:5000`

## 📡 API Endpoints

| Method | Endpoint                  | Access     | Description                     |
|--------|----------------------------|-----------|----------------------------------|
| POST   | `/api/auth/signup`         | Public    | Register new user                |
| POST   | `/api/auth/login`          | Public    | Login & get tokens                |
| POST   | `/api/auth/refresh-token`  | Public    | Get new access token              |
| GET    | `/api/auth/profile`        | Protected | Get logged-in user profile        |
| POST   | `/api/auth/logout`         | Protected | Logout & invalidate tokens        |

### Sample Request/Response

**POST `/api/auth/signup`**
```json
// Request
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "password": "secret123"
}

// Response (201)
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": { "id": "...", "name": "Rahul Sharma", "email": "rahul@example.com" },
    "accessToken": "eyJ...",
    "refreshToken": "eyJ..."
  }
}
```

**POST `/api/auth/login`**
```json
{ "email": "rahul@example.com", "password": "secret123" }
```

**GET `/api/auth/profile`**
Header: `Authorization: Bearer <accessToken>`

**POST `/api/auth/logout`**
Header: `Authorization: Bearer <accessToken>`

## 🧪 Testing with Postman
1. Import the included `Auth_API.postman_collection.json` into Postman.
2. Run **Signup** → copy `accessToken` from response.
3. Set it as `{{accessToken}}` collection variable, or paste into Authorization header of protected requests.
4. Test **Profile** and **Logout** with the Bearer token.
5. Test **Login** again after logout — old token should fail on Profile (401).

## 📤 Submitting This Assignment
- Push this project to a **GitHub repository** (don't commit `.env` — it's in `.gitignore`).
- Add a clear `README.md` (this file) at the repo root.
- Export your Postman collection (`Export → Collection v2.1`) and include it in the repo, OR take screenshots of each request/response and add them to a `/screenshots` folder.
- Share the GitHub repo link + Postman collection/screenshots as required by your instructor.
