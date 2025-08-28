import { useState, useEffect } from "react";

const AdminPanel = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);

  const [form, setForm] = useState({
    id: "",
    name: "",
    category: "",
    price: "",
    rating: "",
    reviews: "",
    image: "",
    description: "",
    features: "",
    badge: "",
  });

  // Load products from localStorage on page load
  useEffect(() => {
    const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(storedProducts);
  }, []);

  // Save products to localStorage whenever updated
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.category || !form.image) {
      alert("Please fill at least Name, Category, and Image URL");
      return;
    }

    if (editingProduct) {
      // Update existing product
      setProducts(
        products.map((p) =>
          p.id === editingProduct.id
            ? {
                ...form,
                id: editingProduct.id,
                rating: parseFloat(form.rating) || 0,
                reviews: parseInt(form.reviews) || 0,
                features: form.features
                  ? form.features.split(",").map((f) => f.trim())
                  : [],
              }
            : p
        )
      );
      setEditingProduct(null);
    } else {
      // Add new product
      setProducts([
        ...products,
        {
          ...form,
          id: Date.now(),
          rating: parseFloat(form.rating) || 0,
          reviews: parseInt(form.reviews) || 0,
          features: form.features
            ? form.features.split(",").map((f) => f.trim())
            : [],
        },
      ]);
    }

    setForm({
      id: "",
      name: "",
      category: "",
      price: "",
      rating: "",
      reviews: "",
      image: "",
      description: "",
      features: "",
      badge: "",
    });
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setForm({
      ...product,
      features: product.features ? product.features.join(", ") : "",
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  // Filter products based on search
  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Admin Panel - Products</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name or category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border p-2 rounded mb-6"
      />

      {/* Product Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow p-4 rounded-lg mb-6 grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Product Name"
          className="border p-2 rounded"
        />
        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Category"
          className="border p-2 rounded"
        />
        <input
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
          className="border p-2 rounded"
        />
        <input
          name="rating"
          value={form.rating}
          onChange={handleChange}
          placeholder="Rating (e.g. 4.8)"
          className="border p-2 rounded"
        />
        <input
          name="reviews"
          value={form.reviews}
          onChange={handleChange}
          placeholder="Reviews Count"
          className="border p-2 rounded"
        />
        <input
          name="image"
          value={form.image}
          onChange={handleChange}
          placeholder="Image URL"
          className="border p-2 rounded"
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          className="border p-2 rounded col-span-2"
        />
        <input
          name="features"
          value={form.features}
          onChange={handleChange}
          placeholder="Features (comma separated)"
          className="border p-2 rounded col-span-2"
        />
        <input
          name="badge"
          value={form.badge}
          onChange={handleChange}
          placeholder="Badge (e.g. Best Seller)"
          className="border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 col-span-2"
        >
          {editingProduct ? "Update Product" : "Add Product"}
        </button>
      </form>

      {/* Products List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white shadow rounded-lg p-4 flex flex-col"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-40 object-cover mb-4 rounded"
              />
              <h2 className="font-bold text-lg">{product.name}</h2>
              <p className="text-sm text-gray-500">{product.category}</p>
              <p className="text-green-600 font-semibold mt-1">
                {product.price}
              </p>
              <p className="text-yellow-500 text-sm">
                ⭐ {product.rating} ({product.reviews} reviews)
              </p>
              {product.badge && (
                <span className="bg-yellow-300 text-xs px-2 py-1 rounded mt-1 w-fit">
                  {product.badge}
                </span>
              )}
              <p className="text-gray-600 mt-2 text-sm">
                {product.description}
              </p>
              {product.features && product.features.length > 0 && (
                <ul className="list-disc list-inside text-sm mt-2">
                  {product.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              )}
              <div className="mt-auto flex gap-2">
                <button
                  onClick={() => handleEdit(product)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(product.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="col-span-3 text-center text-gray-500">
            No products found.
          </p>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
