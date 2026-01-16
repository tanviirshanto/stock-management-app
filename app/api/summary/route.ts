
import connectToDatabase from "@/lib/connectToDatabase ";
import Transaction from "@/models/TransactionModel";
import mongoose from "mongoose";

export async function GET(req) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(req.url);
    const month = searchParams.get("month");
    const year = searchParams.get("year");

    if (!month || !year) {
      return new Response(
        JSON.stringify({ message: "month and year are required" }),
        { status: 400 }
      );
    }

    // Build date range
    const startDate = new Date(`${year}-${month}-01T00:00:00.000Z`);
    const endDate = new Date(startDate);
    endDate.setMonth(endDate.getMonth() + 1);

    const summary = await Transaction.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate, $lt: endDate }
        }
      },
      {
        $group: {
          _id: {
            product: "$product",
            type: "$transactionType"
          },
          totalQuantity: { $sum: "$quantity" }
        }
      },
      {
        $group: {
          _id: "$_id.product",
          sales: {
            $sum: {
              $cond: [{ $eq: ["$_id.type", "sale"] }, "$totalQuantity", 0]
            }
          },
          purchase: {
            $sum: {
              $cond: [{ $eq: ["$_id.type", "purchase"] }, "$totalQuantity", 0]
            }
          }
        }
      },
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "_id",
          as: "product"
        }
      },
      { $unwind: "$product" },
      {
        $project: {
          productId: "$_id",
          productName: "$product.name",
          totalSales: "$sales",
          totalPurchase: "$purchase"
        }
      },
      { $sort: { productName: 1 } }
    ]);

    return new Response(JSON.stringify(summary), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ message: "Internal server error" }),
      { status: 500 }
    );
  }
}
