const mongoose = require("mongoose");

const IdeaSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  quarter: {
    type: String,
  },

  weightage: {
    type: String,
  },

  target: {
    type: String,
  },

  planned: {
  type: Number,
  default: 0,
},

achieved: {
  type: Number,
  default: 0,
},

  category: {
    type: String,
  },

  status: {
    type: String,
    default: "Pending",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Idea", IdeaSchema);