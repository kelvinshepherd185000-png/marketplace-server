
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    required: true
  },
  images: {
    type: [String],
    default: []
  },
  location: {
    type: String,
    default: ""
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  status: {
    type: String,
    enum: ["available", "sold"],
    default: "available"
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("Product", productSchema);
