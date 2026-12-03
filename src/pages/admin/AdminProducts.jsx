
import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  SlidersHorizontal,
  Pencil,
  Trash2,
  Eye,
  X,
  Package,
  IndianRupee,
  AlertTriangle,
  Boxes,
  ImagePlus,
} from "lucide-react";
import "./AdminStyle.css";

const initialProducts = [
  {
    id: 1,
    name: "Brass Pooja Diya",
    sku: "SDJ-DIY-001",
    category: "Diyas & Lamps",
    price: 299,
    stock: 45,
    status: "Active",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=120&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Pure Camphor Tablets",
    sku: "SDJ-CAM-002",
    category: "Pooja Essentials",
    price: 149,
    stock: 8,
    status: "Active",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=120&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Rose Agarbatti",
    sku: "SDJ-INC-003",
    category: "Incense & Fragrance",
    price: 120,
    stock: 3,
    status: "Active",
    image: "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=120&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Sandalwood Dhoop",
    sku: "SDJ-DHO-004",
    category: "Incense & Fragrance",
    price: 199,
    stock: 0,
    status: "Draft",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=120&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Decorative Pooja Thali",
    sku: "SDJ-THA-005",
    category: "Pooja Essentials",
    price: 599,
    stock: 24,
    status: "Active",
    image: "https://images.unsplash.com/photo-1604608672516-346e6c7b6c3a?w=120&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Marigold Flower Garland",
    sku: "SDJ-FLW-006",
    category: "Flowers & Offerings",
    price: 249,
    stock: 12,
    status: "Active",
    image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=120&auto=format&fit=crop",
  },
];

const emptyForm = {
  name: "",
  sku: "",
  category: "Pooja Essentials",
  price: "",
  stock: "",
  status: "Active",
  image: "",
};

function AdminProducts() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.sku.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All Categories" || product.category === category;

      const matchesStatus =
        statusFilter === "All" || product.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [products, search, category, statusFilter]);

  const activeCount = products.filter((p) => p.status === "Active").length;
  const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= 10).length;
  const outOfStockCount = products.filter((p) => p.stock === 0).length;

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
    setMessage("");
  };

  const openEditForm = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      sku: product.sku,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      status: product.status,
      image: product.image,
    });
    setShowForm(true);
    setMessage("");
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.sku.trim() || form.price === "" || form.stock === "") {
      setMessage("Please fill all required fields.");
      return;
    }

    const productData = {
      ...form,
      id: editingId || Date.now(),
      price: Number(form.price),
      stock: Number(form.stock),
      image:
        form.image.trim() ||
        "https://images.unsplash.com/photo-1604608672516-346e6c7b6c3a?w=120&auto=format&fit=crop",
    };

    if (editingId) {
      setProducts((prev) =>
        prev.map((product) => product.id === editingId ? productData : product)
      );
    } else {
      setProducts((prev) => [productData, ...prev]);
    }

    setShowForm(false);
    setForm(emptyForm);
    setEditingId(null);
    setMessage("");
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this product?");
    if (!confirmed) return;

    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  return (
    <div className="admin-products-page">
      <div className="products-page-heading">
        <div>
          <span className="products-eyebrow">STORE CATALOGUE</span>
          <h2>Products Management</h2>
          <p>Manage your products, prices and stock in one place.</p>
        </div>
        <button className="products-add-button" onClick={openAddForm}>
          <Plus size={19} /> Add New Product
        </button>
      </div>

      <div className="products-summary-grid">
        <div className="products-summary-card">
          <div className="products-summary-icon purple"><Package size={21} /></div>
          <div><span>Total Products</span><strong>{products.length}</strong></div>
        </div>
        <div className="products-summary-card">
          <div className="products-summary-icon green"><Boxes size={21} /></div>
          <div><span>Active Products</span><strong>{activeCount}</strong></div>
        </div>
        <div className="products-summary-card">
          <div className="products-summary-icon orange"><AlertTriangle size={21} /></div>
          <div><span>Low Stock</span><strong>{lowStockCount}</strong></div>
        </div>
        <div className="products-summary-card">
          <div className="products-summary-icon red"><IndianRupee size={21} /></div>
          <div><span>Out of Stock</span><strong>{outOfStockCount}</strong></div>
        </div>
      </div>

      <section className="products-table-panel">
        <div className="products-table-heading">
          <div>
            <h3>All Products</h3>
            <p>View and manage your store catalogue</p>
          </div>
          <span className="products-count">{filteredProducts.length} Products</span>
        </div>

        <div className="products-toolbar">
          <label className="products-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search by product name or SKU..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>

          <div className="products-filter">
            <SlidersHorizontal size={17} />
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>All Categories</option>
              <option>Pooja Essentials</option>
              <option>Diyas & Lamps</option>
              <option>Incense & Fragrance</option>
              <option>Flowers & Offerings</option>
              <option>Idols & Decor</option>
              <option>Festive Collections</option>
            </select>
          </div>

          <select
            className="products-status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Draft">Draft</option>
          </select>
        </div>

        <div className="products-table-scroll">
          <table className="products-table">
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>SKU</th>
                <th>CATEGORY</th>
                <th>PRICE</th>
                <th>STOCK</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="product-table-info">
                      <img src={product.image} alt={product.name} />
                      <strong>{product.name}</strong>
                    </div>
                  </td>
                  <td className="product-sku">{product.sku}</td>
                  <td>{product.category}</td>
                  <td className="product-price">₹{product.price.toLocaleString("en-IN")}</td>
                  <td>
                    <span className={`product-stock ${
                      product.stock === 0 ? "out" : product.stock <= 10 ? "low" : "available"
                    }`}>
                      {product.stock === 0 ? "Out of stock" : `${product.stock} in stock`}
                    </span>
                  </td>
                  <td>
                    <span className={`product-status ${product.status.toLowerCase()}`}>
                      {product.status}
                    </span>
                  </td>
                  <td>
                    <div className="product-row-actions">
                      <button
                        type="button"
                        title="View product"
                        onClick={() => setMessage(`${product.name} — SKU: ${product.sku}`)}
                      >
                        <Eye size={17} />
                      </button>
                      <button
                        type="button"
                        title="Edit product"
                        onClick={() => openEditForm(product)}
                      >
                        <Pencil size={17} />
                      </button>
                      <button
                        type="button"
                        title="Delete product"
                        className="delete"
                        onClick={() => handleDelete(product.id)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredProducts.length === 0 && (
            <div className="products-empty-state">
              <Package size={35} />
              <h4>No products found</h4>
              <p>Try changing your search or filter.</p>
              <button onClick={() => {
                setSearch("");
                setCategory("All Categories");
                setStatusFilter("All");
              }}>Clear Filters</button>
            </div>
          )}
        </div>
      </section>

      {message && (
        <div className="products-message">
          <span>{message}</span>
          <button onClick={() => setMessage("")} aria-label="Dismiss"><X size={17} /></button>
        </div>
      )}

      {showForm && (
        <div className="product-modal-backdrop" onClick={() => setShowForm(false)}>
          <div
            className="product-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="product-modal-heading">
              <div>
                <span className="products-eyebrow">CATALOGUE DETAILS</span>
                <h3 id="product-modal-title">
                  {editingId ? "Edit Product" : "Add New Product"}
                </h3>
              </div>
              <button onClick={() => setShowForm(false)} aria-label="Close form">
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="product-form-grid">
                <label className="product-form-full">
                  Product Name *
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleFormChange}
                    placeholder="Enter product name"
                    required
                  />
                </label>

                <label>
                  SKU *
                  <input
                    name="sku"
                    value={form.sku}
                    onChange={handleFormChange}
                    placeholder="e.g. SDJ-001"
                    required
                  />
                </label>

                <label>
                  Category *
                  <select name="category" value={form.category} onChange={handleFormChange}>
                    <option>Pooja Essentials</option>
                    <option>Diyas & Lamps</option>
                    <option>Incense & Fragrance</option>
                    <option>Flowers & Offerings</option>
                    <option>Idols & Decor</option>
                    <option>Festive Collections</option>
                  </select>
                </label>

                <label>
                  Selling Price (₹) *
                  <input
                    type="number"
                    name="price"
                    min="0"
                    value={form.price}
                    onChange={handleFormChange}
                    placeholder="Enter price"
                    required
                  />
                </label>

                <label>
                  Available Stock *
                  <input
                    type="number"
                    name="stock"
                    min="0"
                    value={form.stock}
                    onChange={handleFormChange}
                    placeholder="Enter quantity"
                    required
                  />
                </label>

                <label>
                  Product Status
                  <select name="status" value={form.status} onChange={handleFormChange}>
                    <option>Active</option>
                    <option>Draft</option>
                  </select>
                </label>

                <label>
                  Product Image URL
                  <input
                    name="image"
                    value={form.image}
                    onChange={handleFormChange}
                    placeholder="Paste image URL"
                  />
                </label>
              </div>

              {message && <p className="product-form-error">{message}</p>}

              <div className="product-modal-actions">
                <button type="button" className="product-cancel-button" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="products-add-button">
                  {editingId ? "Save Changes" : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminProducts;
