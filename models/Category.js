const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true }, // "Abs", "Back", "Biceps", etc.
  icon: { type: String }, // Optional field for an icon
  description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Category', categorySchema);
