# MERN Blog Application

A blog platform built with the **MERN** stack. Currently, the **Backend REST API** is implemented with JWT authentication, ownership-protected blog CRUD, like/dislike toggling, comments, and Multer image uploads; the **Frontend** will be built and added next.

## Project Status

- **Backend API**: Completed (Auth, Blogs CRUD, Like/Dislike, Comments, Multer image uploads)
- **Frontend Client**: Planned / Upcoming

---

## Backend Part (Implemented)

### Features
- **Authentication & Authorization**: User signup and login with password hashing and JWT verification (`verifyToken` middleware).
- **Blog CRUD**: Create, read, update, and delete blogs, with ownership checks so users can only update or delete their own posts.
- **Like & Dislike Toggle**: Toggle likes and dislikes using MongoDB atomic operators (`$addToSet`, `$pull`) while keeping like and dislike mutually exclusive for a user.
- **Comments System**: Add comments to a blog, list comments for a blog, and allow comment owners to delete their own comments.
- **Image Uploads (Multer)**: Accept image uploads (`jpeg`, `jpg`, `png`, `webp`, up to 5 MB) via `multipart/form-data`, store files in `uploads/`, and serve them statically from `/uploads`.

### Tech Stack
- **Runtime & Framework**: Node.js, Express.js
- **Database & ODM**: MongoDB, Mongoose
- **Authentication**: JSON Web Tokens (JWT), bcrypt
- **File Uploads**: Multer

### Backend Folder Structure
```text
backend/
├── controllers/
│   ├── auth.controller.js
│   ├── blog.controller.js
│   └── comment.controller.js
├── middleware/
│   ├── authMiddleware.js
│   └── uploadMiddleware.js
├── models/
│   ├── User.js
│   ├── Blog.js
│   └── Comment.js
├── routes/
│   ├── auth.route.js
│   ├── blog.route.js
│   └── comment.route.js
├── uploads/
├── .env
├── .gitignore
└── server.js
```

### Environment Variables
Create a `.env` file in the `backend/` folder with your configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

### Running the Backend Locally
1. Move into the backend folder and install dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Start the development/server process:
   ```bash
   npm run dev
   ```
   *(Or `node server.js` depending on your `package.json` scripts.)*

### API Endpoints
| Module | Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- | :--- |
| Auth | `POST` | `/api/v1/auth/signup` | Public | Register a new user |
| Auth | `POST` | `/api/v1/auth/login` | Public | Authenticate user and receive JWT |
| Blogs | `GET` | `/api/v1/blogs` | Public | Fetch all blogs |
| Blogs | `POST` | `/api/v1/blogs/create` | Protected | Create a blog (supports `image` file in `form-data`) |
| Blogs | `PUT` | `/api/v1/blogs/update/:id` | Owner | Update own blog |
| Blogs | `DELETE` | `/api/v1/blogs/delete/:id` | Owner | Delete own blog |
| Reactions | `PUT` | `/api/v1/blogs/like/:id` | Protected | Toggle like on a blog |
| Reactions | `PUT` | `/api/v1/blogs/dislike/:id` | Protected | Toggle dislike on a blog |
| Comments | `POST` | `/api/v1/comments/:blogId` | Protected | Add a comment to a blog |
| Comments | `GET` | `/api/v1/comments/:blogId` | Public | Fetch comments for a blog |
| Comments | `DELETE` | `/api/v1/comments/:commentId` | Owner | Delete own comment |

---

## Frontend Part (Upcoming)

The frontend is not added yet and will be built separately to connect with these backend endpoints:

