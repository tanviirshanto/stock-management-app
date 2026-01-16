"use client";

import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gray-50 font-sans">
      {/* ---------- Hero Section ---------- */}
      <section className="relative bg-blue-600 text-white">
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Inventory & Transaction Dashboard
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Manage your products, track sales & purchases, and get instant summary reports — all in one place.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link
              href="/products"
              className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-md shadow-md hover:bg-gray-100 transition"
            >
              View Products
            </Link>
            <Link
              href="/transactions"
              className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-md shadow-md hover:bg-gray-100 transition"
            >
              View Transactions
            </Link>
            <Link
              href="/summary"
              className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-md shadow-md hover:bg-gray-100 transition"
            >
              View Summary
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Features Section ---------- */}
      <section className="container mx-auto px-6 py-20">
        <h2 className="text-3xl font-semibold text-gray-700 text-center mb-12">
          Features
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature Card */}
          <div className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Product Management</h3>
            <p className="text-gray-600">
              Add, update, and delete products easily, and track stock in real time.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Transactions</h3>
            <p className="text-gray-600">
              Record sales and purchases, adjust product quantity automatically, and ensure accurate inventory.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Summary Reports</h3>
            <p className="text-gray-600">
              Filter by month and year to view total sales and purchases per product in a clean, interactive dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Call to Action ---------- */}
      <section className="bg-blue-600 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to manage your inventory smarter?
          </h2>
          <p className="mb-8 text-lg md:text-xl max-w-xl mx-auto">
            Get started now and see your stock, transactions, and summary all in one place.
          </p>
          <Link
            href="/products"
            className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-md shadow-md hover:bg-gray-100 transition"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="bg-gray-100 text-gray-600 py-6 text-center">
        &copy; {new Date().getFullYear()} Inventory Dashboard. All rights reserved.
      </footer>
    </main>
  );
}
