const mongoose = require("mongoose");

const CollectionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    handle: { type: String, required: true, unique: true },
    description: String,
    image: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Collection", CollectionSchema);
