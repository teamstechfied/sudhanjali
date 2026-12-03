
import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Tags,
  Package,
  Eye,
  ChevronDown,
  ImagePlus,
  CheckCircle2,
  CircleSlash,
} from "lucide-react";
import "./AdminStyle.css";

const initialCategories = [
  {
    id: 1,
    name: "Pooja Essentials",
    slug: "pooja-essentials",
    description: "Daily pooja essentials and spiritual items.",
    products: 48,
    status: "Active",
    image:
      "https://images.unsplash.com/photo-1604608672516-5e7e1c7e7f7b?w=500",
  },
  {
    id: 2,
    name: "Diyas & Lamps",
    slug: "diyas-lamps",
    description: "Traditional diyas, lamps and lighting essentials.",
    products: 32,
    status: "Active",
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500",
  },
  {
    id: 3,
    name: "Incense & Fragrance",
    slug: "incense-fragrance",
    description: "Agarbatti, dhoop and fragrance products.",
    products: 56,
    status: "Active",
    image:
      "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=500",
  },
  {
    id: 4,
    name: "Idols & Deities",
    slug: "idols-deities",
    description: "Beautiful idols and devotional accessories.",
    products: 24,
    status: "Active",
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=500",
  },
  {
    id: 5,
    name: "Flowers & Garlands",
    slug: "flowers-garlands",
    description: "Fresh-looking artificial flowers and garlands.",
    products: 18,
    status: "Inactive",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500",
  },
  {
    id: 6,
    name: "Festival Collections",
    slug: "festival-collections",
    description: "Special collections for festivals and occasions.",
    products: 42,
    status: "Active",
    image:
      "https://images.unsplash.com/photo-1604608672516-5e7e1c7e7f7b?w=500",
  },
];

const emptyForm = {
  name: "",
  slug: "",
  description: "",
  image: "",
  status: "Active",
};

function AdminCategories() {
  const [categories, setCategories] = useState(initialCategories);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteId, setDeleteId] = useState(null);

  const filteredCategories = useMemo(() => {
    return categories.filter((category) => {
      const matchesSearch =
        category.name.toLowerCase().includes(search.toLowerCase()) ||
        category.slug.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || category.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [categories, search, statusFilter]);

  const activeCount = categories.filter(
    (item) => item.status === "Active"
  ).length;

  const inactiveCount = categories.filter(
    (item) => item.status === "Inactive"
  ).length;

  const totalProducts = categories.reduce(
    (total, item) => total + Number(item.products || 0),
    0
  );

  const openAddModal = () => {
    setEditingCategory(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (category) => {
    setEditingCategory(category);
    setForm({
      name: category.name,
      slug: category.slug,
      description: category.description,
      image: category.image,
      status: category.status,
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingCategory(null);
    setForm(emptyForm);
  };

  const handleNameChange = (value) => {
    setForm((prev) => ({
      ...prev,
      name: value,
      slug: editingCategory
        ? prev.slug
        : value
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, ""),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) return;

    if (editingCategory) {
      setCategories((prev) =>
        prev.map((item) =>
          item.id === editingCategory.id
            ? { ...item, ...form }
            : item
        )
      );
    } else {
      const newCategory = {
        id: Date.now(),
        ...form,
        products: 0,
      };

      setCategories((prev) => [newCategory, ...prev]);
    }

    closeModal();
  };

  const toggleStatus = (id) => {
    setCategories((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === "Active" ? "Inactive" : "Active",
            }
          : item
      )
    );
  };

  const handleDelete = () => {
    setCategories((prev) =>
      prev.filter((item) => item.id !== deleteId)
    );
    setDeleteId(null);
  };

  return (
    <div className="admin-categories-page">

      {/* Page Heading */}
      <div className="categories-page-heading">
        <div>
          <div className="categories-breadcrumb">
            Catalogue <span>/</span> Categories
          </div>
          <h2>Category Management</h2>
          <p>
            Organise your products into meaningful categories and
            collections.
          </p>
        </div>

        <button className="categories-add-btn" onClick={openAddModal}>
          <Plus size={19} />
          Add New Category
        </button>
      </div>

      {/* Stats */}
      <section className="categories-stats">
        <article className="category-stat-card">
          <div className="category-stat-icon">
            <Tags size={21} />
          </div>
          <div>
            <span>Total Categories</span>
            <h3>{categories.length}</h3>
            <small>All store categories</small>
          </div>
        </article>

        <article className="category-stat-card">
          <div className="category-stat-icon active-stat-icon">
            <CheckCircle2 size={21} />
          </div>
          <div>
            <span>Active Categories</span>
            <h3>{activeCount}</h3>
            <small>Visible on storefront</small>
          </div>
        </article>

        <article className="category-stat-card">
          <div className="category-stat-icon inactive-stat-icon">
            <CircleSlash size={21} />
          </div>
          <div>
            <span>Inactive Categories</span>
            <h3>{inactiveCount}</h3>
            <small>Currently hidden</small>
          </div>
        </article>

        <article className="category-stat-card">
          <div className="category-stat-icon products-stat-icon">
            <Package size={21} />
          </div>
          <div>
            <span>Products Assigned</span>
            <h3>{totalProducts}</h3>
            <small>Across all categories</small>
          </div>
        </article>
      </section>

      {/* Categories Listing */}
      <section className="categories-table-panel">
        <div className="categories-table-heading">
          <div>
            <h3>All Categories</h3>
            <p>View and manage your store categories.</p>
          </div>

          <span className="categories-total-label">
            {filteredCategories.length} Categories
          </span>
        </div>

        {/* Filters */}
        <div className="categories-toolbar">
          <div className="categories-search">
            <Search size={19} />
            <input
              type="search"
              placeholder="Search categories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="categories-filter">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            <ChevronDown size={16} />
          </div>
        </div>

        {/* Table */}
        <div className="categories-table-wrapper">
          <table className="categories-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Slug</th>
                <th>Products</th>
                <th>Status</th>
                <th>Visibility</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredCategories.length > 0 ? (
                filteredCategories.map((category) => (
                  <tr key={category.id}>
                    <td>
                      <div className="category-table-info">
                        <div className="category-table-image">
                          {category.image ? (
                            <img
                              src={category.image}
                              alt={category.name}
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                              }}
                            />
                          ) : (
                            <Tags size={21} />
                          )}
                        </div>

                        <div>
                          <strong>{category.name}</strong>
                          <span>{category.description}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="category-slug">
                        {category.slug}
                      </span>
                    </td>

                    <td>
                      <span className="category-product-count">
                        <Package size={15} />
                        {category.products}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`category-status ${
                          category.status === "Active"
                            ? "category-active"
                            : "category-inactive"
                        }`}
                      >
                        {category.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className={`category-visibility-btn ${
                          category.status === "Active"
                            ? "visibility-on"
                            : "visibility-off"
                        }`}
                        onClick={() => toggleStatus(category.id)}
                      >
                        <Eye size={15} />
                        {category.status === "Active" ? "Visible" : "Hidden"}
                      </button>
                    </td>

                    <td>
                      <div className="category-row-actions">
                        <button
                          className="category-edit-btn"
                          onClick={() => openEditModal(category)}
                          aria-label={`Edit ${category.name}`}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          className="category-delete-btn"
                          onClick={() => setDeleteId(category.id)}
                          aria-label={`Delete ${category.name}`}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">
                    <div className="categories-empty-state">
                      <Tags size={34} />
                      <h3>No categories found</h3>
                      <p>Try another search or add a new category.</p>
                      <button onClick={openAddModal}>
                        <Plus size={17} />
                        Add Category
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="categories-table-footer">
          <span>
            Showing {filteredCategories.length} of {categories.length} categories
          </span>
          <span>Category list</span>
        </div>
      </section>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="category-modal-overlay" onClick={closeModal}>
          <div
            className="category-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="category-modal-heading">
              <div>
                <span className="category-modal-eyebrow">
                  CATALOGUE MANAGEMENT
                </span>
                <h3>
                  {editingCategory ? "Edit Category" : "Add New Category"}
                </h3>
                <p>
                  Add category details for your Sudhanjali store.
                </p>
              </div>

              <button onClick={closeModal} aria-label="Close modal">
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="category-form-group">
                <label>
                  Category Name <span>*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Pooja Essentials"
                  value={form.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  required
                />
              </div>

              <div className="category-form-group">
                <label>Category Slug</label>
                <input
                  type="text"
                  placeholder="pooja-essentials"
                  value={form.slug}
                  onChange={(e) =>
                    setForm({ ...form, slug: e.target.value })
                  }
                />
                <small>Used in the category URL.</small>
              </div>

              <div className="category-form-group">
                <label>Description</label>
                <textarea
                  rows="3"
                  placeholder="Write a short category description..."
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
              </div>

              <div className="category-form-group">
                <label>Category Image URL</label>
                <div className="category-image-input">
                  <ImagePlus size={19} />
                  <input
                    type="url"
                    placeholder="https://example.com/category-image.jpg"
                    value={form.image}
                    onChange={(e) =>
                      setForm({ ...form, image: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="category-form-group">
                <label>Category Status</label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="category-modal-actions">
                <button
                  type="button"
                  className="category-cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button type="submit" className="category-save-btn">
                  {editingCategory ? "Update Category" : "Save Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteId !== null && (
        <div
          className="category-modal-overlay"
          onClick={() => setDeleteId(null)}
        >
          <div
            className="category-delete-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="delete-modal-icon">
              <Trash2 size={25} />
            </div>

            <h3>Delete Category?</h3>
            <p>
              Are you sure you want to delete this category? This action
              cannot be undone.
            </p>

            <div className="category-modal-actions">
              <button
                className="category-cancel-btn"
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>

              <button
                className="category-confirm-delete-btn"
                onClick={handleDelete}
              >
                Delete Category
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminCategories;
