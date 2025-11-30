import Movie from "../models/Movie.js";

// Show all movies
export const getMovies = async (req, res) => {
    const movies = await Movie.find();
    res.render("movies/index", { movies });
};

// Show form to add a movie
export const getCreateMovie = (req, res) => {
    res.render("movies/create");
};

// Handle creating a movie
export const postCreateMovie = async (req, res) => {
    await Movie.create(req.body); // Save movie to database
    res.redirect("/movies");
};

// Show edit form
export const getEditMovie = async (req, res) => {
    const movie = await Movie.findById(req.params.id);
    res.render("movies/edit", { movie });
};

// Handle updating a movie
export const postEditMovie = async (req, res) => {
    await Movie.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/movies");
};

// Show delete confirmation page
export const getDeleteConfirm = async (req, res) => {
    const movie = await Movie.findById(req.params.id);
    res.render("movies/deleteConfirm", { movie });
};

// Handle deleting a movie
export const deleteMovie = async (req, res) => {
    await Movie.findByIdAndDelete(req.params.id);
    res.redirect("/movies");
};
