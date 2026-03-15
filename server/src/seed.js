require("dotenv").config();
const { connectDB } = require("./db");
const Product = require("./models/Product");
const Collection = require("./models/Collection");
const Testimonial = require("./models/Testimonial");
const seed = require("./data/seedData");

const run = async () => {
  await connectDB();

  await Product.deleteMany({});
  await Collection.deleteMany({});
  await Testimonial.deleteMany({});

  await Collection.insertMany(seed.collections);
  await Product.insertMany(seed.products);
  await Testimonial.insertMany(seed.testimonials);

  console.log("Seeded data successfully");
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
