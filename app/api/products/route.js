// app/api/products/route.js

import connectToDatabase from "../../../lib/connectToDatabase ";
import Product from "../../../models/ProductModel";

// Handle GET Request
export async function GET() {
  await connectToDatabase();

  try {
    const products = await Product.find({});
    return new Response(JSON.stringify(products), { status: 200 });
  } catch (error) {
    return new Response(
      JSON.stringify({ message: "Failed to fetch products." }),
      { status: 500 }
    );
  }
}

// Handle POST Request
export async function POST(req) {
  await connectToDatabase();
  const { serialNumber, name, quantity } = await req.json();

  if (!serialNumber || !name || !quantity) {
    return new Response(
      JSON.stringify({ message: "Missing required fields." }),
      { status: 400 }
    );
  }

  try {
    const newProduct = new Product({ serialNumber, name, quantity });
    const savedProduct = await newProduct.save();
    return new Response(JSON.stringify(savedProduct), { status: 201 });
  } catch (error) {
    return new Response(
      JSON.stringify({ message: "Failed to create product." }),
      { status: 500 }
    );
  }
}
