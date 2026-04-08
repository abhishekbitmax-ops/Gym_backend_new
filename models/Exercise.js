const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  name: { type: String, required: true }, // "Crunches", "Reverse Crunch"
  level: { 
    type: String, 
    enum: ['Beginner', 'Intermediate', 'Advanced'], 
    default: 'Beginner' 
  },
  duration: { type: Number, required: true }, // duration in minutes
  category: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Category', 
    required: true 
  },
  videoUrl: { type: String }, // URL for playing the exercise video
  icon: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Exercise', exerciseSchema);
