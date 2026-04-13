# Professional URL Shortener

A clean, full-stack URL shortening service built with Node.js, Express, and MongoDB. This application provides a minimalist and professional interface for managing links and tracking analytics.

## ✨ Key Features

- **💎 Premium UI**: Modern glassmorphic dashboard built with a responsive mobile-first design.
- **🛡️ Secure & Robust**: Implementation of `helmet`, `cors`, and role-based access control (ADMIN/NORMAL).
- **🔐 User Authentication**: Secure login/signup system using JSON Web Tokens (JWT) and HTTP-only cookies.
- **🚀 Fast Redirection**: High-speed link resolution using optimized MongoDB lookups.
- **📊 Real-time Analytics**: Detailed tracking of engagement metrics, including total clicks and visit history.
- **🔗 Smart IDs**: Collision-resistant short link generation powered by `nanoid`.

## 🛠️ Modern Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Templating**: EJS with advanced CSS3
- **Security**: JWT, Bcrypt, Helmet, CORS
- **Process Management**: Nodemon (Development)

## ⚙️ Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/RishabhYadav17/short-url.git
   cd short-url
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   PORT=8000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_secure_secret_key
   ```

4. **Run LinkSwift**
   ```bash
   npm start
   ```

## 📂 Architecture

```text
├── controllers/    # API & Page logic
├── middleware/     # Auth & Security checks
├── models/         # Database schemas
├── routes/         # endpoint definitions
├── service/        # JWT utilities
├── views/          # Premium EJS templates
└── index.js        # Main entry point
```

## 📝 License

This project is licensed under the [MIT License](LICENSE).

---
Developed with ❤️ by [Rishabh Yadav](https://github.com/RishabhYadav17)
