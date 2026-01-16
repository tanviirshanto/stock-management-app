"use client";

import { useEffect, useState } from "react";

// ---------- CREATE TRANSACTION MODAL ----------
function CreateTransactionModal({ visible, products, onClose, onCreate }) {
  const [productId, setProductId] = useState("");
  const [type, setType] = useState("purchase");
  const [quantity, setQuantity] = useState("");
  const [date, setDate] = useState("");

  const handleCreate = () => {
    if (!productId || !type || !quantity)
      return alert("All fields are required");
    onCreate({ productId, transactionType: type, quantity, date });
    setProductId("");
    setType("purchase");
    setQuantity("");
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
      <div className="bg-white text-black p-6 rounded-lg shadow-lg w-1/3">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Create Transaction
        </h2>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full p-2 mb-2 border border-gray-300 rounded-md"
        />
        <select
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          className="w-full p-2 mb-2 border border-gray-300 rounded-md"
        >
          <option value="">Select Product</option>
          {products.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name}
            </option>
          ))}
        </select>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full p-2 mb-2 border border-gray-300 rounded-md"
        >
          <option value="purchase">Purchase</option>
          <option value="sale">Sale</option>
        </select>
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="w-full p-2 mb-4 border border-gray-300 rounded-md"
        />
        <div className="flex justify-end">
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded-md"
            onClick={handleCreate}
          >
            Create
          </button>
          <button
            className="ml-2 bg-gray-400 text-white px-4 py-2 rounded-md"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------- EDIT TRANSACTION MODAL ----------
function EditTransactionModal({
  visible,
  transaction,
  products,
  onClose,
  onSave,
}) {
  const [productId, setProductId] = useState("");
  const [type, setType] = useState("purchase");
  const [quantity, setQuantity] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (transaction) {
      setProductId(transaction.product._id);
      setType(transaction.transactionType);
      setQuantity(transaction.quantity);
      setDate(transaction.date);
    }
  }, [transaction]);

  const handleSave = () => {
    onSave(transaction._id, {
      productId,
      transactionType: type,
      quantity,
      date,
    });
  };

  if (!visible || !transaction) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
      <div className="bg-white text-black p-6 rounded-lg shadow-lg w-1/3">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Edit Transaction
        </h2>
        <input
          type="date"
          value={date?.slice(0, 10)}
          onChange={(e) => setDate(e.target.value)}
          className="w-full p-2 mb-2 border border-gray-300 rounded-md"
        />

        <select
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          className="w-full p-2 mb-2 border border-gray-300 rounded-md "
        >
          {products.map((p) => (
            <option key={p._id} value={p._id} className="">
              {p.name}
            </option>
          ))}
        </select>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full p-2 mb-2 border border-gray-300 rounded-md"
        >
          <option value="purchase">Purchase</option>
          <option value="sale">Sale</option>
        </select>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="w-full p-2 mb-4 border border-gray-300 rounded-md"
        />
        <div className="flex justify-end">
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded-md"
            onClick={handleSave}
          >
            Save
          </button>
          <button
            className="ml-2 bg-gray-400 text-white px-4 py-2 rounded-md"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------- DELETE MODAL ----------
function DeleteTransactionModal({ visible, transaction, onClose, onDelete }) {
  if (!visible || !transaction) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
      <div className="bg-white text-black p-6 rounded-lg shadow-lg w-1/3">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Delete Transaction
        </h2>
        <p className="mb-6">
          Are you sure you want to delete this transaction?
        </p>
        <div className="flex justify-end">
          <button
            className="bg-red-600 text-white px-4 py-2 rounded-md"
            onClick={onDelete}
          >
            Delete
          </button>
          <button
            className="ml-2 bg-gray-400 text-white px-4 py-2 rounded-md"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------- TRANSACTIONS TABLE ----------
function TransactionsTable({ transactions, onEdit, onDelete }) {
  if (!transactions.length)
    return <p className="text-center p-4">No transactions found.</p>;

  return (
    <div className="overflow-x-auto bg-white shadow-md rounded-lg">
      <table className="min-w-full table-auto">
        <thead className="bg-gray-200 text-gray-600">
          <tr>
            <th className="px-6 py-3 text-left">Date</th>

            <th className="px-6 py-3 text-left">Product</th>
            <th className="px-6 py-3 text-left">Type</th>
            <th className="px-6 py-3 text-left">Quantity</th>
            <th className="px-6 py-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody className="text-black border-none">
          {transactions.map((tx) => (
            <tr className="border-b hover:bg-gray-50 border-none" key={tx._id}>
              <td className="px-6 py-4">
                {new Date(tx.createdAt).toLocaleString()}
              </td>
              <td className="px-6 py-4">{tx.product.name}</td>
              <td className="px-6 py-4">{tx.transactionType}</td>
              <td className="px-6 py-4">{tx.quantity}</td>

              <td className="px-6 py-4">
                <button
                  className="text-blue-600 hover:text-blue-800"
                  onClick={() => onEdit(tx)}
                >
                  Edit
                </button>
                <button
                  className="text-red-600 hover:text-red-800 ml-4"
                  onClick={() => onDelete(tx)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---------- MAIN TRANSACTION PAGE ----------
export default function TransactionPage() {
  const [transactions, setTransactions] = useState([]);
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [productFilter, setProductFilter] = useState("");
  const [monthFilter, setMonthFilter] = useState("");

  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [transactionToEdit, setTransactionToEdit] = useState(null);
  const [transactionToDelete, setTransactionToDelete] = useState(null);

  // ---------- FETCH PRODUCTS ----------
  const fetchProducts = async () => {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
  };

  // ---------- FETCH TRANSACTIONS ----------
  const fetchTransactions = async () => {
    const params = new URLSearchParams({ page, limit: 10 });
    if (productFilter) params.append("productId", productFilter);
    if (monthFilter) params.append("month", monthFilter);
    const res = await fetch(`/api/transaction?${params.toString()}`);
    const data = await res.json();
    setTransactions(data.transactions);
    setTotalPages(data.totalPages);
  };

  useEffect(() => {
    fetchProducts();
    fetchTransactions();
  }, [page, productFilter, monthFilter]);

  // ---------- CRUD HANDLERS ----------
  const handleCreate = async (newTx) => {
    const res = await fetch("/api/transaction", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTx),
    });
    if (res.ok) fetchTransactions();
    setCreateModalVisible(false);
  };

  const handleSaveEdit = async (id, updatedTx) => {
    const res = await fetch(`/api/transaction/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedTx),
    });
    if (res.ok) fetchTransactions();
    setEditModalVisible(false);
    setTransactionToEdit(null);
  };

  const handleDelete = async () => {
    const res = await fetch(`/api/transaction/${transactionToDelete._id}`, {
      method: "DELETE",
    });
    if (res.ok) fetchTransactions();
    setDeleteModalVisible(false);
    setTransactionToDelete(null);
  };

  return (
    <div className="container  mx-auto p-6">
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-3xl font-semibold text-gray-700">Transactions</h1>
        <button
          className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
          onClick={() => setCreateModalVisible(true)}
        >
          Create Transaction
        </button>
      </div>

      {/* ---------- FILTERS ---------- */}
      <div className="flex gap-4 mb-4">
        <select
          value={productFilter}
          onChange={(e) => setProductFilter(e.target.value)}
          className="p-2 border border-gray-300 rounded-md"
        >
          <option value="">All Products</option>
          {products.map((p) => (
            <option key={p._id} value={p._id} className="text-black">
              {p.name}
            </option>
          ))}
        </select>
        <input
          type="month"
          value={monthFilter}
          onChange={(e) => setMonthFilter(e.target.value)}
          className="p-2 border border-gray-300 rounded-md"
        />
      </div>

      {/* ---------- TRANSACTIONS TABLE ---------- */}
      <TransactionsTable
        transactions={transactions}
        onEdit={(tx) => {
          setTransactionToEdit(tx);
          setEditModalVisible(true);
        }}
        onDelete={(tx) => {
          setTransactionToDelete(tx);
          setDeleteModalVisible(true);
        }}
      />

      {/* ---------- PAGINATION ---------- */}
      <div className="flex justify-center gap-2 mt-4">
        <button
          disabled={page <= 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-4 py-2 bg-gray-300 rounded-md"
        >
          Prev
        </button>
        <span className="px-4 py-2">
          {page} / {totalPages}
        </span>
        <button
          disabled={page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 bg-gray-300 rounded-md"
        >
          Next
        </button>
      </div>

      {/* ---------- MODALS ---------- */}
      <CreateTransactionModal
        visible={createModalVisible}
        products={products}
        onClose={() => setCreateModalVisible(false)}
        onCreate={handleCreate}
      />
      <EditTransactionModal
        visible={editModalVisible}
        transaction={transactionToEdit}
        products={products}
        onClose={() => setEditModalVisible(false)}
        onSave={handleSaveEdit}
      />
      <DeleteTransactionModal
        visible={deleteModalVisible}
        transaction={transactionToDelete}
        onClose={() => setDeleteModalVisible(false)}
        onDelete={handleDelete}
      />
    </div>
  );
}
