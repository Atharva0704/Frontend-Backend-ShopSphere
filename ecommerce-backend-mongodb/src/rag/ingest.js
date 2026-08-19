const { Document } = require("@langchain/core/documents");

require("../models/User");

const Product = require("../models/Product");
const Vendor = require("../models/Vendor");
const Review = require("../models/Review");

const { getVectorStore } = require("./vectorStore");

async function buildProductDocuments() {
  const products = await Product.find().lean();

  const documents = [];

  for (const product of products) {
    const vendor = await Vendor.findOne({
      userId: product.vendorId,
    }).lean();

    const reviews = await Review.find({
      productId: product._id,
    })
      .populate("userId", "name")
      .lean();

    const reviewText = reviews.length
      ? reviews
          .map((r) => `Rating: ${r.rating}/5\nReview: ${r.review}`)
          .join("\n\n")
      : "No reviews available.";

    const content = `
Product Name: ${product.name}
Brand: ${product.brand}
Category: ${product.category}
Price: ₹${product.price}
Stock: ${product.stock}
Rating: ${product.rating || 0}/5
Review Count: ${product.reviewCount || 0}

Description:
${product.description}

Vendor:
${vendor?.storeName || "Unknown vendor"}

Customer Reviews:
${reviewText}
`;

    documents.push(
      new Document({
        pageContent: content,
        metadata: {
          productId: product._id.toString(),
          type: "product",
          name: product.name,
          brand: product.brand,
          category: product.category,
        },
      }),
    );
  }

  return documents;
}

async function ingestProducts() {
  const documents = await buildProductDocuments();

  const vectorStore = await getVectorStore();

  await vectorStore.addDocuments(documents);

  console.log(`Indexed ${documents.length} ShopSphere products`);
}

module.exports = {
  ingestProducts,
};
