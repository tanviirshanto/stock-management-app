"use client";

import { useEffect, useState } from "react";

export default function SummaryPage() {
  const [month, setMonth] = useState("01");
  const [year, setYear] = useState("2026");
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchSummary = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/summary?month=${month}&year=${year}`);
      const data = await res.json();
      setSummary(data);
    } catch (err) {
      console.error(err);
      alert("Failed to load summary");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  return (
    <div className="bg-gray-100 font-sans min-h-screen">
      <div className="container mx-auto p-6">
        {/* ---------- HEADER ---------- */}
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-3xl font-semibold text-gray-700">
            Summary
          </h1>

          <div className="flex space-x-4">
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="p-2 border border-gray-300 rounded-md text-black"
            >
              {[
                "01","02","03","04","05","06",
                "07","08","09","10","11","12",
              ].map((m, i) => (
                <option key={m} value={m}>
                  {new Date(0, i).toLocaleString("en", { month: "long" })}
                </option>
              ))}
            </select>

            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="p-2 border border-gray-300 rounded-md text-black"
            >
              <option value="2026">2026</option>
              <option value="2025">2025</option>
            </select>

            <button
              onClick={fetchSummary}
              className="bg-blue-500 text-white px-4 py-2 rounded-md"
            >
              Filter
            </button>
          </div>
        </div>

        {/* ---------- TABLE ---------- */}
        <div className="overflow-x-auto bg-white shadow-md rounded-lg">
          <table className="min-w-full table-auto">
            <thead className="bg-gray-200 text-gray-600">
              <tr >
                <th className="px-6 py-3 text-left w-1/5">
                  Product Name
                </th>
                <th className="px-6 py-3 text-left w-1/5">
                  Total Sales
                </th>
                <th className="px-6 py-3 text-left w-1/5">
                  Total Purchase
                </th>
              </tr>
            </thead>

            <tbody>
              {loading && (
                <tr className="border-none">
                  <td colSpan="3" className="text-center py-6">
                    Loading...
                  </td>
                </tr>
              )}

              {!loading && summary.length === 0 && (
                <tr>
                  <td colSpan="3" className="text-center py-6">
                    No data found
                  </td>
                </tr>
              )}

              {!loading &&
                summary.map((item) => (
                  <tr
                    key={item.productId}
                    className="border-b hover:bg-gray-50 text-black border-none"
                  >
                    <td className="px-6 py-4">
                      {item.productName}
                    </td>
                    <td className="px-6 py-4">
                      {item.totalSales}
                    </td>
                    <td className="px-6 py-4">
                      {item.totalPurchase}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
