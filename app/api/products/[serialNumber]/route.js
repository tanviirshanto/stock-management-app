import connectToDatabase from "@/lib/connectToDatabase ";
import Product from "../../../../models/ProductModel";

// PUT: Update a product using serialNumber
export async function PUT(req, { params }) {
  await connectToDatabase();

  const { serialNumber } = await params; // Get serialNumber from URL
  const { updateData } = await req.json();

  console.log("data received", serialNumber, updateData);
  if (!serialNumber) {
    return new Response(
      JSON.stringify({ message: "serialNumber is required." }),
      { status: 400 }
    );
  }

  try {
    const updatedProduct = await Product.findOneAndUpdate(
      { serialNumber },
      updateData,
      { new: true } // Return the updated document
    );

    if (!updatedProduct) {
      return new Response(
        JSON.stringify({ message: "Product not found." }),
        { status: 404 }
      );
    }

    return new Response(JSON.stringify(updatedProduct), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ message: "Failed to update product." }),
      { status: 500 }
    );
  }
}

// DELETE: Delete a product using serialNumber
export async function DELETE(req, { params }) {
  await connectToDatabase();

  const { serialNumber } = await params; // Get serialNumber from URL

  if (!serialNumber) {
    return new Response(
      JSON.stringify({ message: "serialNumber is required." }),
      { status: 400 }
    );
  }

  try {
    const deletedProduct = await Product.findOneAndDelete({ serialNumber });

    if (!deletedProduct) {
      return new Response(
        JSON.stringify({ message: "Product not found." }),
        { status: 404 }
      );
    }

    return new Response(
      JSON.stringify({ message: "Product deleted successfully." }),
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ message: "Failed to delete product." }),
      { status: 500 }
    );
  }
}
