import express from "express";
import passport from "../config/passport.js";

const router = express.Router();

// Google login
router.get("/google",
    passport.authenticate("google", { scope: ["profile", "email"] })
);

// Google callback
router.get(
    "/google/callback",
    passport.authenticate("google", { failureRedirect: "/" }),
    (req, res) => {
        res.redirect("/movies");
    }
);

// GitHub login
router.get("/github",
    passport.authenticate("github", { scope: ["user:email"] })
);

// GitHub callback
router.get(
    "/github/callback",
    passport.authenticate("github", { failureRedirect: "/" }),
    (req, res) => {
        res.redirect("/movies");
    }
);

// Logout
router.get("/logout", (req, res) => {
    req.logout((err) => {
        res.redirect("/");
    });
});

export default router;
