const mongoose = require("mongoose");

const VariantSchema = new mongoose.Schema(
  {
    name: String,
    value: String
  },
  { _id: false }
);

const DescriptionSchema = new mongoose.Schema(
  {
    benefits: [String],
    features: [String]
  },
  { _id: false }
);

const SeoSchema = new mongoose.Schema(
  {
    title: String,
    description: String
  },
  { _id: false }
);

const ProductSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    handle: { type: String, required: true, unique: true },
    vendor: String,
    productType: String,
    tags: [String],
    collections: [String],
    price: Number,
    compareAtPrice: Number,
    sku: String,
    inventory: Number,
    variants: [VariantSchema],
    shippingSnippet: String,
    seo: SeoSchema,
    images: [String],
    description: DescriptionSchema
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", ProductSchema);
