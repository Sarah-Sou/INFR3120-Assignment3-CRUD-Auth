import "./loadEnv.js"; 
import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import movieRoutes from "./routes/movies.js";

import session from "express-session";
import passport from "./config/passport.js";
import authRoutes from "./routes/auth.js";

dotenv.config();
connectDB();

const app = express();

// ⭐ Make user available in EJS
app.use((req, res, next) => {
    res.locals.user = req.user;
    next();
});

// Body parsers
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ⭐ Session setup
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
    })
);

// ⭐ Passport auth
app.use(passport.initialize());
app.use(passport.session());

// EJS setup
app.set("view engine", "ejs");
app.set("views", "./views");

// Static files
app.use(express.static("public"));

// Home
app.get("/", (req, res) => {
    res.render("home");
});

// ⭐ Auth (Google + GitHub)
app.use("/auth", authRoutes);

// Movies
app.use("/movies", movieRoutes);

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
    console.log(`Server running on http://localhost:${PORT}`)
);
