// app/api/transaction/route.js

import Product from "@/models/ProductModel";
import mongoose from "mongoose";
import Transaction from "@/models/TransactionModel";
import connectToDatabase from "@/lib/connectToDatabase ";

export async function GET(req) {
  try {
    await connectToDatabase();

    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get("page")) || 1;
    const limit = parseInt(url.searchParams.get("limit")) || 50;
    const productId = url.searchParams.get("productId");
    const month = url.searchParams.get("month");

    let filters = {};

    if (productId) {
      filters.product = mongoose.Types.ObjectId(productId);
    }

    if (month) {
      const startOfMonth = new Date(`${month}-01T00:00:00.000Z`);
      const endOfMonth = new Date(
        new Date(startOfMonth).setMonth(startOfMonth.getMonth() + 1)
      );
      filters.createdAt = { $gte: startOfMonth, $lt: endOfMonth };
    }

    const totalTransactions = await Transaction.countDocuments(filters);
    const transactions = await Transaction.find(filters)
      .populate("product")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    return new Response(
      JSON.stringify({
        transactions,
        totalPages: Math.ceil(totalTransactions / limit),
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ message: "Internal server error." }), {
      status: 500,
    });
  }
}

export async function POST(req) {
  try {
    await connectToDatabase();

    const { productId, transactionType, quantity, date } = await req.json();

    // Validate input
    if (!productId || !transactionType || !quantity) {
      return new Response(
        JSON.stringify({ message: "All fields are required." }),
        { status: 400 }
      );
    }

    // Connect to the database
    if (!mongoose.connection.readyState) {
      await mongoose.connect(process.env.MONGO_URI); // Use your MongoDB URI here
    }

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return new Response(JSON.stringify({ message: "Product not found." }), {
        status: 404,
      });
    }

    // Update product quantity based on transaction type
    if (transactionType === "purchase") {
      product.quantity += quantity; // Increase stock on purchase
    } else if (transactionType === "sale") {
      product.quantity -= quantity; // Decrease stock on sale
    } else {
      return new Response(
        JSON.stringify({ message: "Invalid transaction type." }),
        { status: 400 }
      );
    }

    // Save the updated product quantity
    await product.save();

    // Create and save the transaction record
    const transaction = new Transaction({
      product: product._id,
      transactionType,
      quantity,
      createdAt: date ? new Date(date) : new Date(),
    });

    await transaction.save();

    return new Response(
      JSON.stringify({ message: "Transaction recorded successfully." }),
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ message: "Internal server error." }), {
      status: 500,
    });
  }
}
