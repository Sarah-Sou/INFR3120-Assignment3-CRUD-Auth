import express from "express";
import {
    getMovies,
    getCreateMovie,
    postCreateMovie,
    getEditMovie,
    postEditMovie,
    getDeleteConfirm,
    deleteMovie
} from "../controllers/moviesController.js";

// ⭐ NEW — import login protection (this is the only addition)
import { isLoggedIn } from "../middleware/auth.js";

const router = express.Router();

// List all movies (public)
router.get("/", getMovies);

// Add movie form (protected)
router.get("/create", isLoggedIn, getCreateMovie);

// Handle add movie (protected)
router.post("/create", isLoggedIn, postCreateMovie);

// Edit form (protected)
router.get("/edit/:id", isLoggedIn, getEditMovie);

// Handle edit (protected)
router.post("/edit/:id", isLoggedIn, postEditMovie);

// Delete confirmation page (protected)
router.get("/delete/:id", isLoggedIn, getDeleteConfirm);

// Handle delete (protected)
router.post("/delete/:id", isLoggedIn, deleteMovie);

export default router;
