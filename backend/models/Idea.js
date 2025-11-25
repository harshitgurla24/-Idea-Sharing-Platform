import mongoose from "mongoose";

const CommentSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User" 
  },
  text: String,
});

const IdeaSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User" 
  },
  title: { 
    type: String, 
    required: true 
  },
  description: String,
  tags: [String],
  category: String,
  likes: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User" 
  }],
  comments: [CommentSchema],
}, { timestamps: true });

export default mongoose.model("Idea", IdeaSchema);
