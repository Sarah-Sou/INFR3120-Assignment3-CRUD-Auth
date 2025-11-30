import mongoose from "mongoose";

// Movie schema (structure of a movie document)
const MovieSchema = new mongoose.Schema({
    title: { type: String, required: true },   // Movie title
    genre: { type: String, required: true },   // Movie genre
    year: { type: Number, required: true },    // Release year
    status: {                                   // Watching status
        type: String,
        enum: ["Watching", "Completed", "Want to Watch", "On Hold", "Dropped"],
        default: "Want to Watch"
    }
});

// Export model so controllers can use it
const Movie = mongoose.model("Movie", MovieSchema);
export default Movie;
