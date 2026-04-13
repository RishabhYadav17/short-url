require('dotenv').config();
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const cors = require('cors');

const { checkForAuthentication, restrictTo } = require('./middleware/auth');
const { connectDB } = require('./connect');
const URL = require('./models/url');

const urlRoutes = require('./routes/url');
const staticRoute = require('./routes/staticRouter');
const userRoute = require('./routes/user');

const app = express();
const PORT = process.env.PORT || 8000;
const MONGODB_URL = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/short-url";

// Database Connection
connectDB(MONGODB_URL)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch((err) => console.error('❌ MongoDB Connection Error:', err));

// Settings
app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));

// Middleware
app.use(helmet({
    contentSecurityPolicy: false, // Disable for EJS scripts and external fonts
}));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthentication);

// Routes
app.use("/url", restrictTo(["NORMAL", "ADMIN"]), urlRoutes);
app.use("/user", userRoute);
app.use("/", staticRoute);

app.get('/url/:shortId', async (req, res) => {
    try {
        const shortId = req.params.shortId;
        const entry = await URL.findOneAndUpdate(
            { shortId },
            { $push: { visitHistory: { timestamp: Date.now() } } },
            { new: true }
        );
        
        if (!entry) {
            return res.status(404).render('home', { 
                error: "URL not found or has been removed." 
            });
        }
        
        res.redirect(entry.originalUrl);
    } catch (error) {
        console.error("Redirect error:", error);
        res.status(500).send("Internal Server Error");
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});