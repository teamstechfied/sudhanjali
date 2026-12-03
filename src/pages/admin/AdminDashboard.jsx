
import { Link } from "react-router-dom";
import {
  Package,
  Tags,
  ShoppingBag,
  Users,
  FileText,
  ArrowUpRight,
  ArrowDownRight,
  IndianRupee,
  ShoppingCart,
  PackageCheck,
  AlertTriangle,
  Eye,
  Plus,
  ChevronRight,
} from "lucide-react";

const stats = [
  {
    title: "Total Revenue",
    value: "₹2,48,650",
    change: "+12.8%",
    note: "Compared to last month",
    icon: IndianRupee,
    trend: "up",
  },
  {
    title: "Total Orders",
    value: "1,284",
    change: "+8.2%",
    note: "Compared to last month",
    icon: ShoppingCart,
    trend: "up",
  },
  {
    title: "Total Products",
    value: "356",
    change: "+4.5%",
    note: "Compared to last month",
    icon: PackageCheck,
    trend: "up",
  },
  {
    title: "Total Customers",
    value: "892",
    change: "-2.4%",
    note: "Compared to last month",
    icon: Users,
    trend: "down",
  },
];

const salesData = [
  { day: "Mon", value: 45 },
  { day: "Tue", value: 68 },
  { day: "Wed", value: 52 },
  { day: "Thu", value: 82 },
  { day: "Fri", value: 61 },
  { day: "Sat", value: 95 },
  { day: "Sun", value: 73 },
];

const orders = [
  {
    id: "#SDJ-1048",
    customer: "Aarav Sharma",
    date: "02 Dec 2026",
    amount: "₹1,450",
    payment: "Paid",
    status: "Processing",
  },
  {
    id: "#SDJ-1047",
    customer: "Priya Verma",
    date: "02 Dec 2026",
    amount: "₹890",
    payment: "COD",
    status: "Placed",
  },
  {
    id: "#SDJ-1046",
    customer: "Rahul Mehta",
    date: "01 Dec 2026",
    amount: "₹2,350",
    payment: "Paid",
    status: "Shipped",
  },
  {
    id: "#SDJ-1045",
    customer: "Neha Gupta",
    date: "01 Dec 2026",
    amount: "₹675",
    payment: "Paid",
    status: "Delivered",
  },
];

const lowStock = [
  {
    name: "Brass Pooja Diya",
    category: "Diyas & Lamps",
    stock: 5,
  },
  {
    name: "Pure Camphor Tablets",
    category: "Pooja Essentials",
    stock: 8,
  },
  {
    name: "Rose Agarbatti",
    category: "Incense & Fragrance",
    stock: 3,
  },
  {
    name: "Sandalwood Dhoop",
    category: "Incense & Fragrance",
    stock: 6,
  },
];

function AdminDashboard() {
  return (
    <div className="admin-content">

      {/* Welcome Section */}
      <section className="dashboard-welcome">
        <div>
          <span className="welcome-eyebrow">
            WEDNESDAY, 02 DECEMBER 2026
          </span>

          <h2>
            Namaste, Store Admin <span>✦</span>
          </h2>

          <p>Here's what's happening with your store today.</p>
        </div>

        <Link to="/admin/products" className="admin-primary-button">
          <Plus size={18} />
          Add New Product
        </Link>
      </section>

      {/* Statistics Cards */}
      <section className="admin-stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article className="admin-stat-card" key={stat.title}>
              <div className="stat-card-top">
                <span>{stat.title}</span>

                <div className="stat-icon">
                  <Icon size={20} />
                </div>
              </div>

              <h3>{stat.value}</h3>

              <div className="stat-card-bottom">
                <span
                  className={
                    stat.trend === "up" ? "trend-up" : "trend-down"
                  }
                >
                  {stat.trend === "up" ? (
                    <ArrowUpRight size={15} />
                  ) : (
                    <ArrowDownRight size={15} />
                  )}

                  {stat.change}
                </span>

                <span>{stat.note}</span>
              </div>
            </article>
          );
        })}
      </section>

      {/* Sales and Stock Section */}
      <section className="dashboard-middle-grid">

        {/* Sales Overview */}
        <article className="admin-panel sales-panel">
          <div className="panel-heading">
            <div>
              <h3>Sales Overview</h3>
              <p>Your store's revenue performance</p>
            </div>

            <select defaultValue="week" aria-label="Sales period">
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>
          </div>

          <div className="sales-total">
            <strong>₹48,650</strong>
            <span>
              <ArrowUpRight size={15} /> 12.8%
            </span>
            <small>Revenue this week</small>
          </div>

          <div className="sales-chart">
            <div className="chart-y-labels">
              <span>₹10k</span>
              <span>₹7.5k</span>
              <span>₹5k</span>
              <span>₹2.5k</span>
              <span>₹0</span>
            </div>

            <div className="chart-bars">
              {salesData.map((item) => (
                <div className="chart-column" key={item.day}>
                  <div className="chart-bar-track">
                    <div
                      className={`chart-bar ${
                        item.day === "Sat" ? "highlight-bar" : ""
                      }`}
                      style={{ height: `${item.value}%` }}
                      title={`${item.value}%`}
                    />
                  </div>

                  <span>{item.day}</span>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Low Stock Alert */}
        <article className="admin-panel stock-panel">
          <div className="panel-heading">
            <div>
              <h3>Low Stock Alert</h3>
              <p>Products that need restocking</p>
            </div>

            <span className="stock-alert-count">
              <AlertTriangle size={15} />
              4 Items
            </span>
          </div>

          <div className="low-stock-list">
            {lowStock.map((item) => (
              <div className="low-stock-item" key={item.name}>
                <div className="stock-product-icon">
                  <Package size={19} />
                </div>

                <div className="stock-product-info">
                  <strong>{item.name}</strong>
                  <span>{item.category}</span>
                </div>

                <div className="stock-quantity">
                  <strong>{item.stock}</strong>
                  <span>Left</span>
                </div>
              </div>
            ))}
          </div>

          <Link to="/admin/inventory" className="panel-footer-link">
            Manage inventory
            <ChevronRight size={16} />
          </Link>
        </article>
      </section>

      {/* Recent Orders */}
      <section className="admin-panel recent-orders-panel">
        <div className="panel-heading orders-heading">
          <div>
            <h3>Recent Orders</h3>
            <p>Keep track of your latest customer orders</p>
          </div>

          <Link to="/admin/orders" className="view-all-link">
            View all orders
            <ChevronRight size={16} />
          </Link>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-orders-table">
            <thead>
              <tr>
                <th>ORDER ID</th>
                <th>CUSTOMER</th>
                <th>DATE</th>
                <th>AMOUNT</th>
                <th>PAYMENT</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="order-id">{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.date}</td>
                  <td className="order-amount">{order.amount}</td>

                  <td>
                    <span
                      className={`payment-badge ${
                        order.payment === "Paid" ? "paid" : "cod"
                      }`}
                    >
                      {order.payment}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`order-status status-${order.status
                        .toLowerCase()
                        .replaceAll(" ", "-")}`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="table-action"
                      aria-label={`View ${order.id}`}
                    >
                      <Eye size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Quick Actions and Store Summary */}
      <section className="dashboard-bottom-grid">

        {/* Quick Actions */}
        <article className="admin-panel quick-actions-panel">
          <div className="panel-heading">
            <div>
              <h3>Quick Actions</h3>
              <p>Manage your store faster</p>
            </div>
          </div>

          <div className="quick-actions-grid">
            <Link to="/admin/products" className="quick-action">
              <span>
                <Plus size={20} />
              </span>
              <strong>Add Product</strong>
            </Link>

            <Link to="/admin/orders" className="quick-action">
              <span>
                <ShoppingBag size={20} />
              </span>
              <strong>Manage Orders</strong>
            </Link>

            <Link to="/admin/categories" className="quick-action">
              <span>
                <Tags size={20} />
              </span>
              <strong>Categories</strong>
            </Link>

            <Link to="/admin/blogs" className="quick-action">
              <span>
                <FileText size={20} />
              </span>
              <strong>Write a Blog</strong>
            </Link>
          </div>
        </article>

        {/* Store Summary */}
        <article className="admin-panel store-summary-panel">
          <div className="panel-heading">
            <div>
              <h3>Store Summary</h3>
              <p>A quick look at your store</p>
            </div>
          </div>

          <div className="summary-row">
            <span>Active Products</span>
            <strong>312</strong>
          </div>

          <div className="summary-row">
            <span>Pending Orders</span>
            <strong>18</strong>
          </div>

          <div className="summary-row">
            <span>Out of Stock</span>
            <strong className="summary-warning">06</strong>
          </div>

          <div className="summary-row">
            <span>New Customers</span>
            <strong>42</strong>
          </div>
        </article>
      </section>

      {/* Footer */}
      <footer className="admin-footer">
        <span>© 2026 Sudhanjali. All rights reserved.</span>

        <span>
          Made with care for your store{" "}
          <span className="footer-heart">♥</span>
        </span>
      </footer>

    </div>
  );
}

export default AdminDashboard;
