"use client";

import { useEffect, useState } from "react";

// ---------- CREATE MODAL ----------
function CreateModal({ visible, onClose, onCreate }) {
  const [serial, setSerial] = useState("");
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleCreate = () => {
    if (!serial || !name || !quantity) return alert("All fields are required");
    onCreate({ serialNumber: serial, name, quantity });
    setSerial(""); setName(""); setQuantity("");
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
      <div className="bg-white text-black p-6 rounded-lg shadow-lg w-1/3">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Create Product</h2>
        <input
          type="text" placeholder="Serial No." value={serial}
          onChange={(e) => setSerial(e.target.value)}
          className="w-full p-2 mb-2 border border-gray-300 rounded-md"
        />
        <input
          type="text" placeholder="Name" value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 mb-2 border border-gray-300 rounded-md"
        />
        <input
          type="number" placeholder="Quantity" value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="w-full p-2 mb-4 border border-gray-300 rounded-md"
        />
        <div className="flex justify-end">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md" onClick={handleCreate}>Create</button>
          <button className="ml-2 bg-gray-400 text-white px-4 py-2 rounded-md" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

// ---------- EDIT MODAL ----------
function EditModal({ visible, product, onClose, onSave }) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  useEffect(() => {
    if (product) {
      setName(product.name);
      setQuantity(product.quantity);
    }
  }, [product]);

  const handleSave = () => {
    onSave(product.serialNumber, { name, quantity });
  };

  if (!visible || !product) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
      <div className="bg-white text-black p-6 rounded-lg shadow-lg w-1/3">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Edit Product</h2>
        <input
          type="text" placeholder="Name" value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 mb-2 border border-gray-300 rounded-md"
        />
        <input
          type="number" placeholder="Quantity" value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="w-full p-2 mb-4 border border-gray-300 rounded-md"
        />
        <div className="flex justify-end">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md" onClick={handleSave}>Save</button>
          <button className="ml-2 bg-gray-400 text-white px-4 py-2 rounded-md" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

// ---------- DELETE MODAL ----------
function DeleteModal({ visible, serial, onClose, onDelete }) {
  if (!visible || !serial) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
      <div className="bg-white text-black p-6 rounded-lg shadow-lg w-1/3">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Delete Product</h2>
        <p className="mb-6">Are you sure you want to delete {serial}?</p>
        <div className="flex justify-end">
          <button className="bg-red-600 text-white px-4 py-2 rounded-md" onClick={onDelete}>Delete</button>
          <button className="ml-2 bg-gray-400 text-white px-4 py-2 rounded-md" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

// ---------- PRODUCTS TABLE ----------
function ProductsTable({ products, onEdit, onDelete }) {
  if (!products.length) return <p className="text-center p-4">Loading products...</p>;

  return (
    <div className="overflow-x-auto bg-white shadow-md rounded-lg">
      <table className="min-w-full table-auto">
        <thead className="bg-gray-200 text-gray-600">
          <tr>
            <th className="px-6 py-3 text-left">Serial No.</th>
            <th className="px-6 py-3 text-left">Name</th>
            <th className="px-6 py-3 text-left">Quantity</th>
            <th className="px-6 py-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody className="text-black">
          {products.map((product) => (
            <tr className=" hover:bg-gray-50" key={product.serialNumber}>
              <td className="px-6 py-4">{product.serialNumber}</td>
              <td className="px-6 py-4">{product.name}</td>
              <td className="px-6 py-4">{product.quantity}</td>
              <td className="px-6 py-4">
                <button className="text-blue-600 hover:text-blue-800" onClick={() => onEdit(product)}>Edit</button>
                <button className="text-red-600 hover:text-red-800 ml-4" onClick={() => onDelete(product.serialNumber)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---------- MAIN PAGE ----------
export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);

  // ---------- FETCH PRODUCTS ----------
  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ---------- CRUD HANDLERS ----------
  const handleCreate = async (newProduct) => {
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    });
    if (res.ok) fetchProducts();
    setCreateModalVisible(false);
  };

  const handleSaveEdit = async (serial, updateData) => {
    const res = await fetch(`/api/products/${serial}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ updateData }),
    });
    if (res.ok) fetchProducts();
    setEditModalVisible(false);
    setProductToEdit(null);
  };

  const handleDelete = async () => {
    const res = await fetch(`/api/products/${productToDelete}`, { method: "DELETE" });
    if (res.ok) fetchProducts();
    setDeleteModalVisible(false);
    setProductToDelete(null);
  };

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-3xl font-semibold text-gray-700">Product Inventory</h1>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700" onClick={() => setCreateModalVisible(true)}>Create Product</button>
      </div>

      <ProductsTable
        products={products}
        onEdit={(p) => { setProductToEdit(p); setEditModalVisible(true); }}
        onDelete={(serial) => { setProductToDelete(serial); setDeleteModalVisible(true); }}
      />

      <CreateModal visible={createModalVisible} onClose={() => setCreateModalVisible(false)} onCreate={handleCreate} />
      <EditModal visible={editModalVisible} product={productToEdit} onClose={() => setEditModalVisible(false)} onSave={handleSaveEdit} />
      <DeleteModal visible={deleteModalVisible} serial={productToDelete} onClose={() => setDeleteModalVisible(false)} onDelete={handleDelete} />
    </div>
  );
}
