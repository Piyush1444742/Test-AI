const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number },
  email: { type: String },
  course: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Student', StudentSchema);
