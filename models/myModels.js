import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    googleID: {
        type: String,
        required: true,
        unique: true
    },
    name: String,
    email: String,
    avatar: String
});

export default mongoose.model("User", userSchema);
