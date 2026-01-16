// app/api/transaction/[id]/route.js

import connectToDatabase from "@/lib/connectToDatabase ";
import Transaction from "@/models/TransactionModel";
import mongoose from "mongoose";

// GET method to fetch a transaction by ID
export async function GET(req, { params }) {
  try {
    await connectToDatabase();

    const { id } = await params; // Get the transaction ID from the URL

    // Fetch the transaction by ID and populate product details
    const transaction = await Transaction.findById(id).populate("product");

    if (!transaction) {
      return new Response(
        JSON.stringify({ message: "Transaction not found." }),
        { status: 404 }
      );
    }

    // Return the transaction details
    return new Response(JSON.stringify(transaction), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ message: "Internal server error." }), {
      status: 500,
    });
  }
}

// PUT method to edit a transaction and adjust product quantity
export async function PUT(req, { params }) {
  try {
    await connectToDatabase();

    const { id } = await params; // Get the transaction ID from the URL
    const { quantity, transactionType, date } = await req.json();

    // Validate input
    if (!quantity || !transactionType) {
      return new Response(
        JSON.stringify({
          message: "All fields (quantity, transactionType) are required.",
        }),
        { status: 400 }
      );
    }

    // Fetch the transaction by ID and populate product details
    const transaction = await Transaction.findById(id).populate("product");

    if (!transaction) {
      return new Response(
        JSON.stringify({ message: "Transaction not found." }),
        { status: 404 }
      );
    }

    const product = transaction.product;

    // Adjust the product quantity based on the original transaction type before the update
    if (transaction.transactionType === "purchase") {
      product.quantity -= transaction.quantity; // Decrease stock from the original transaction
    } else if (transaction.transactionType === "sale") {
      product.quantity += transaction.quantity; // Increase stock from the original transaction
    }

    // Adjust the product quantity based on the new transaction type after the update
    if (transactionType === "purchase") {
      product.quantity += quantity; // Increase stock if it's a purchase
    } else if (transactionType === "sale") {
      // if (product.quantity < quantity) {
      //   return new Response(
      //     JSON.stringify({ message: "Insufficient stock for sale." }),
      //     { status: 400 }
      //   );
      // }
      product.quantity -= quantity; // Decrease stock if it's a sale
    } else {
      return new Response(
        JSON.stringify({ message: "Invalid transaction type." }),
        { status: 400 }
      );
    }

    // Update the transaction with new details
    transaction.quantity = quantity;
    transaction.transactionType = transactionType;
    if (date) {
      transaction.date = new Date(date);
    }

    // Save the updated product and transaction
    await product.save();
    await transaction.save();

    return new Response(
      JSON.stringify({
        message:
          "Transaction updated successfully and product quantity adjusted.",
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

// DELETE method to delete a transaction and adjust product quantity
export async function DELETE(req, { params }) {
  try {
    await connectToDatabase();

    const { id } = await params; // Get the transaction ID from the URL

    // Find the transaction by ID and populate product details
    const transaction = await Transaction.findById(id).populate("product");

    if (!transaction) {
      return new Response(
        JSON.stringify({ message: "Transaction not found." }),
        { status: 404 }
      );
    }

    const product = transaction.product;

    // Adjust product quantity based on the transaction type
    if (transaction.transactionType === "purchase") {
      product.quantity -= transaction.quantity; // Decrease stock on deleting purchase transaction
    } else if (transaction.transactionType === "sale") {
      product.quantity += transaction.quantity; // Increase stock on deleting sale transaction
    }

    // Save the updated product quantity
    await product.save();

    // Delete the transaction
    await Transaction.findByIdAndDelete(id);

    return new Response(
      JSON.stringify({
        message:
          "Transaction deleted successfully and product quantity adjusted.",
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
