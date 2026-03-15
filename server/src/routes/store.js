const express = require("express");
const Product = require("../models/Product");
const Collection = require("../models/Collection");
const Testimonial = require("../models/Testimonial");
const seed = require("../data/seedData");

const router = express.Router();

const useMemory = process.env.USE_IN_MEMORY === "true";

const memory = {
  products: seed.products,
  collections: seed.collections,
  testimonials: seed.testimonials
};

router.get("/brand", async (req, res) => {
  res.json(seed.brand);
});

router.get("/collections", async (req, res) => {
  if (useMemory) return res.json(memory.collections);
  const items = await Collection.find().lean();
  res.json(items);
});

router.get("/products", async (req, res) => {
  const { collection } = req.query;
  if (useMemory) {
    const items = collection
      ? memory.products.filter((p) => p.collections.includes(collection))
      : memory.products;
    return res.json(items);
  }
  const query = collection ? { collections: collection } : {};
  const items = await Product.find(query).lean();
  res.json(items);
});

router.get("/products/:handle", async (req, res) => {
  const { handle } = req.params;
  if (useMemory) {
    const item = memory.products.find((p) => p.handle === handle);
    if (!item) return res.status(404).json({ message: "Not found" });
    return res.json(item);
  }
  const item = await Product.findOne({ handle }).lean();
  if (!item) return res.status(404).json({ message: "Not found" });
  res.json(item);
});

router.get("/testimonials", async (req, res) => {
  if (useMemory) return res.json(memory.testimonials);
  const items = await Testimonial.find().lean();
  res.json(items);
});

router.get("/trust-badges", (req, res) => {
  res.json(seed.trustBadges);
});

router.get("/policies", (req, res) => {
  res.json(seed.policies);
});

router.get("/faqs", (req, res) => {
  res.json(seed.faqs);
});

router.get("/discounts", (req, res) => {
  res.json(seed.discounts);
});

router.post("/discounts/validate", (req, res) => {
  const { code, subtotal } = req.body || {};
  const found = seed.discounts.find((d) => d.code.toUpperCase() === String(code || "").toUpperCase());
  if (!found) return res.status(400).json({ valid: false, message: "Invalid code" });

  let discountAmount = 0;
  if (found.type === "percent") discountAmount = (subtotal || 0) * (found.value / 100);
  if (found.type === "fixed") discountAmount = found.value;

  res.json({ valid: true, discount: found, discountAmount });
});

router.post("/shipping/calc", (req, res) => {
  const { subtotal } = req.body || {};
  const freeThreshold = 65;
  const standard = 6;
  const isFree = (subtotal || 0) >= freeThreshold;
  res.json({
    method: "Standard",
    cost: isFree ? 0 : standard,
    freeThreshold,
    eta: "4–7 business days"
  });
});

module.exports = router;
