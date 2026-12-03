import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  FileText,
  Eye,
  ChevronDown,
  ImagePlus,
  CheckCircle2,
  FilePen,
  Star,
  CalendarDays,
  Clock3,
} from "lucide-react";
import "./AdminStyle.css";

const blogCategories = [
  "Pooja Rituals",
  "Festival Guides",
  "Traditions",
  "Devotional Living",
];

const initialBlogs = [
  {
    id: 1,
    title: "Creating a Peaceful Space for Your Daily Pooja",
    slug: "daily-pooja-essentials",
    category: "Pooja Rituals",
    author: "Sudhanjali Team",
    excerpt:
      "A simple guide to preparing your home mandir and choosing the essentials that make everyday worship feel special.",
    content: "",
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=500&q=80",
    date: "2026-12-01",
    readTime: "5 min read",
    status: "Published",
    featured: true,
  },
  {
    id: 2,
    title: "The Meaning Behind Lighting a Diya",
    slug: "meaning-of-lighting-diya",
    category: "Traditions",
    author: "Sudhanjali Team",
    excerpt:
      "Discover the symbolism of light in Indian traditions and why lighting a diya is part of daily prayers.",
    content: "",
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=500&q=80",
    date: "2026-11-25",
    readTime: "4 min read",
    status: "Published",
    featured: false,
  },
  {
    id: 3,
    title: "How to Choose the Right Incense for Your Home",
    slug: "choosing-incense-for-home",
    category: "Devotional Living",
    author: "Sudhanjali Team",
    excerpt:
      "Explore different fragrance options and learn how to create a calm atmosphere for prayer and meditation.",
    content: "",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=500&q=80",
    date: "2026-11-20",
    readTime: "6 min read",
    status: "Published",
    featured: false,
  },
  {
    id: 4,
    title: "A Thoughtful Checklist for Festival Pooja Preparation",
    slug: "festival-pooja-preparation",
    category: "Festival Guides",
    author: "Sudhanjali Team",
    excerpt:
      "Prepare for your celebrations with a practical checklist of pooja essentials, offerings and decorations.",
    content: "",
    image:
      "https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?auto=format&fit=crop&w=500&q=80",
    date: "2026-11-15",
    readTime: "5 min read",
    status: "Draft",
    featured: false,
  },
];

const today = () => new Date().toISOString().slice(0, 10);

const emptyForm = {
  title: "",
  slug: "",
  category: blogCategories[0],
  author: "Sudhanjali Team",
  excerpt: "",
  content: "",
  image: "",
  date: today(),
  readTime: "",
  status: "Draft",
  featured: false,
};

const slugify = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const estimateReadTime = (text) => {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
};

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

function AdminBlogs() {
  const [blogs, setBlogs] = useState(initialBlogs);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteId, setDeleteId] = useState(null);

  const filteredBlogs = useMemo(() => {
    const text = search.trim().toLowerCase();
    return blogs.filter((blog) => {
      const matchesSearch =
        !text ||
        blog.title.toLowerCase().includes(text) ||
        blog.slug.toLowerCase().includes(text) ||
        blog.author.toLowerCase().includes(text);
      const matchesStatus =
        statusFilter === "All" || blog.status === statusFilter;
      const matchesCategory =
        categoryFilter === "All" || blog.category === categoryFilter;
      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [blogs, search, statusFilter, categoryFilter]);

  const publishedCount = blogs.filter((b) => b.status === "Published").length;
  const draftCount = blogs.filter((b) => b.status === "Draft").length;
  const featuredCount = blogs.filter((b) => b.featured).length;

  const updateField = (field, value) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const openAddModal = () => {
    setEditingBlog(null);
    setForm({ ...emptyForm, date: today() });
    setShowModal(true);
  };

  const openEditModal = (blog) => {
    setEditingBlog(blog);
    const { id: _id, ...rest } = blog;
    setForm({ ...emptyForm, ...rest });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingBlog(null);
    setForm(emptyForm);
  };

  const handleTitleChange = (value) => {
    setForm((prev) => ({
      ...prev,
      title: value,
      slug: editingBlog ? prev.slug : slugify(value),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    const data = {
      ...form,
      title: form.title.trim(),
      slug: form.slug.trim() || slugify(form.title),
      readTime:
        form.readTime.trim() ||
        estimateReadTime(`${form.excerpt} ${form.content}`),
    };

    setBlogs((prev) => {
      // Only one featured post at a time
      const next = data.featured
        ? prev.map((b) => ({ ...b, featured: false }))
        : prev;

      if (editingBlog) {
        return next.map((b) =>
          b.id === editingBlog.id ? { ...b, ...data } : b
        );
      }
      return [{ id: Date.now(), ...data }, ...next];
    });

    closeModal();
  };

  const toggleStatus = (id) => {
    setBlogs((prev) =>
      prev.map((b) =>
        b.id === id
          ? { ...b, status: b.status === "Published" ? "Draft" : "Published" }
          : b
      )
    );
  };

  const toggleFeatured = (id) => {
    setBlogs((prev) =>
      prev.map((b) => ({
        ...b,
        featured: b.id === id ? !b.featured : false,
      }))
    );
  };

  const handleDelete = () => {
    setBlogs((prev) => prev.filter((b) => b.id !== deleteId));
    setDeleteId(null);
  };

  return (
    <div className="admin-categories-page admin-blogs-page">
      {/* Page Heading */}
      <div className="categories-page-heading">
        <div>
          <div className="categories-breadcrumb">
            Content <span>/</span> Blogs
          </div>
          <h2>Blog Management</h2>
          <p>Write, publish and manage articles for your storefront blog.</p>
        </div>

        <button className="categories-add-btn" onClick={openAddModal}>
          <Plus size={19} />
          Create New Blog
        </button>
      </div>

      {/* Stats */}
      <section className="categories-stats">
        <article className="category-stat-card">
          <div className="category-stat-icon">
            <FileText size={21} />
          </div>
          <div>
            <span>Total Blogs</span>
            <h3>{blogs.length}</h3>
            <small>All articles</small>
          </div>
        </article>

        <article className="category-stat-card">
          <div className="category-stat-icon active-stat-icon">
            <CheckCircle2 size={21} />
          </div>
          <div>
            <span>Published</span>
            <h3>{publishedCount}</h3>
            <small>Live on storefront</small>
          </div>
        </article>

        <article className="category-stat-card">
          <div className="category-stat-icon inactive-stat-icon">
            <FilePen size={21} />
          </div>
          <div>
            <span>Drafts</span>
            <h3>{draftCount}</h3>
            <small>Not yet published</small>
          </div>
        </article>

        <article className="category-stat-card">
          <div className="category-stat-icon products-stat-icon">
            <Star size={21} />
          </div>
          <div>
            <span>Featured</span>
            <h3>{featuredCount}</h3>
            <small>Highlighted on blog page</small>
          </div>
        </article>
      </section>

      {/* Blogs Listing */}
      <section className="categories-table-panel">
        <div className="categories-table-heading">
          <div>
            <h3>All Blogs</h3>
            <p>View and manage your blog articles.</p>
          </div>
          <span className="categories-total-label">
            {filteredBlogs.length} Blogs
          </span>
        </div>

        {/* Filters */}
        <div className="categories-toolbar">
          <div className="categories-search">
            <Search size={19} />
            <input
              type="search"
              placeholder="Search by title, slug or author..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="blogs-filters">
            <div className="categories-filter">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                aria-label="Filter by category"
              >
                <option value="All">All Categories</option>
                {blogCategories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} />
            </div>

            <div className="categories-filter">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by status"
              >
                <option value="All">All Status</option>
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
              </select>
              <ChevronDown size={16} />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="categories-table-wrapper">
          <table className="categories-table">
            <thead>
              <tr>
                <th>Blog</th>
                <th>Category</th>
                <th>Published On</th>
                <th>Status</th>
                <th>Visibility</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredBlogs.length > 0 ? (
                filteredBlogs.map((blog) => (
                  <tr key={blog.id}>
                    <td>
                      <div className="category-table-info blog-table-info">
                        <div className="category-table-image blog-table-image">
                          {blog.image ? (
                            <img
                              src={blog.image}
                              alt={blog.title}
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                              }}
                            />
                          ) : (
                            <FileText size={21} />
                          )}
                        </div>

                        <div>
                          <strong>
                            {blog.title}
                            {blog.featured && (
                              <span className="blog-featured-badge">
                                <Star size={11} /> Featured
                              </span>
                            )}
                          </strong>
                          <span>/{blog.slug}</span>
                          <span className="blog-meta">
                            {blog.author} · <Clock3 size={12} />{" "}
                            {blog.readTime}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="category-slug">{blog.category}</span>
                    </td>

                    <td>
                      <span className="category-product-count">
                        <CalendarDays size={15} />
                        {formatDate(blog.date)}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`category-status ${
                          blog.status === "Published"
                            ? "category-active"
                            : "category-inactive"
                        }`}
                      >
                        {blog.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className={`category-visibility-btn ${
                          blog.status === "Published"
                            ? "visibility-on"
                            : "visibility-off"
                        }`}
                        onClick={() => toggleStatus(blog.id)}
                      >
                        <Eye size={15} />
                        {blog.status === "Published" ? "Unpublish" : "Publish"}
                      </button>
                    </td>

                    <td>
                      <div className="category-row-actions">
                        <button
                          className={`category-edit-btn blog-feature-btn ${
                            blog.featured ? "is-featured" : ""
                          }`}
                          onClick={() => toggleFeatured(blog.id)}
                          aria-label={`Toggle featured for ${blog.title}`}
                          title={blog.featured ? "Unfeature" : "Mark as featured"}
                        >
                          <Star size={17} />
                        </button>

                        <button
                          className="category-edit-btn"
                          onClick={() => openEditModal(blog)}
                          aria-label={`Edit ${blog.title}`}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          className="category-delete-btn"
                          onClick={() => setDeleteId(blog.id)}
                          aria-label={`Delete ${blog.title}`}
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
                      <FileText size={34} />
                      <h3>No blogs found</h3>
                      <p>Try another search or create a new blog.</p>
                      <button onClick={openAddModal}>
                        <Plus size={17} />
                        Create Blog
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
            Showing {filteredBlogs.length} of {blogs.length} blogs
          </span>
          <span>Blog list</span>
        </div>
      </section>

      {/* Create / Edit Modal */}
      {showModal && (
        <div className="category-modal-overlay" onClick={closeModal}>
          <div
            className="category-modal blog-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="category-modal-heading">
              <div>
                <span className="category-modal-eyebrow">
                  CONTENT MANAGEMENT
                </span>
                <h3>{editingBlog ? "Edit Blog" : "Create New Blog"}</h3>
                <p>Write an article for the Sudhanjali blog.</p>
              </div>

              <button onClick={closeModal} aria-label="Close modal">
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="category-form-group">
                <label>
                  Blog Title <span>*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. The Meaning Behind Lighting a Diya"
                  value={form.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  required
                />
              </div>

              <div className="blog-form-row">
                <div className="category-form-group">
                  <label>Blog Slug</label>
                  <input
                    type="text"
                    placeholder="meaning-of-lighting-diya"
                    value={form.slug}
                    onChange={(e) => updateField("slug", e.target.value)}
                  />
                  <small>Used in the blog URL.</small>
                </div>

                <div className="category-form-group">
                  <label>Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => updateField("category", e.target.value)}
                  >
                    {blogCategories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="blog-form-row">
                <div className="category-form-group">
                  <label>Author</label>
                  <input
                    type="text"
                    placeholder="Author name"
                    value={form.author}
                    onChange={(e) => updateField("author", e.target.value)}
                  />
                </div>

                <div className="category-form-group">
                  <label>Publish Date</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => updateField("date", e.target.value)}
                  />
                </div>
              </div>

              <div className="category-form-group">
                <label>
                  Excerpt <span>*</span>
                </label>
                <textarea
                  rows="2"
                  placeholder="A short summary shown on the blog listing..."
                  value={form.excerpt}
                  onChange={(e) => updateField("excerpt", e.target.value)}
                  required
                />
              </div>

              <div className="category-form-group">
                <label>Content</label>
                <textarea
                  rows="8"
                  placeholder="Write the full article here..."
                  value={form.content}
                  onChange={(e) => updateField("content", e.target.value)}
                />
                <small>
                  {form.content.trim().split(/\s+/).filter(Boolean).length} words
                </small>
              </div>

              <div className="category-form-group">
                <label>Cover Image URL</label>
                <div className="category-image-input">
                  <ImagePlus size={19} />
                  <input
                    type="url"
                    placeholder="https://example.com/blog-cover.jpg"
                    value={form.image}
                    onChange={(e) => updateField("image", e.target.value)}
                  />
                </div>
                {form.image && (
                  <img
                    className="blog-cover-preview"
                    src={form.image}
                    alt="Cover preview"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    onLoad={(e) => {
                      e.currentTarget.style.display = "block";
                    }}
                  />
                )}
              </div>

              <div className="blog-form-row">
                <div className="category-form-group">
                  <label>Read Time</label>
                  <input
                    type="text"
                    placeholder="Auto (e.g. 5 min read)"
                    value={form.readTime}
                    onChange={(e) => updateField("readTime", e.target.value)}
                  />
                </div>

                <div className="category-form-group">
                  <label>Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => updateField("status", e.target.value)}
                  >
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                  </select>
                </div>
              </div>

              <label className="blog-featured-check">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => updateField("featured", e.target.checked)}
                />
                Mark as featured article
              </label>

              <div className="category-modal-actions">
                <button
                  type="button"
                  className="category-cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button type="submit" className="category-save-btn">
                  {editingBlog
                    ? "Update Blog"
                    : form.status === "Published"
                    ? "Publish Blog"
                    : "Save Draft"}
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

            <h3>Delete Blog?</h3>
            <p>
              Are you sure you want to delete this blog? This action cannot be
              undone.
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
                Delete Blog
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminBlogs;
