import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    googleId: { type: String },
    githubId: { type: String },
    displayName: { type: String, required: true }
});

const User = mongoose.model("User", UserSchema);
export default User;
