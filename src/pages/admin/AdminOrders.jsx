
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Eye,
  X,
  Package,
  ShoppingBag,
  IndianRupee,
  Clock,
  Truck,
  CheckCircle2,
  XCircle,
  CalendarDays,
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  UserRound,
  Printer,
  ArrowUpRight,
} from "lucide-react";
import "./AdminStyle.css";

const initialOrders = [
  {
    id: "SDJ-1048",
    date: "02 Dec 2026",
    customer: "Aarav Sharma",
    email: "aarav.sharma@example.com",
    phone: "9876543210",
    items: [
      { name: "Brass Pooja Diya", quantity: 2, price: 450 },
      { name: "Pure Camphor Tablets", quantity: 1, price: 550 },
    ],
    total: 1450,
    payment: "Paid",
    paymentMethod: "Razorpay",
    status: "Processing",
    address: "Flat 204, Green Residency, Sector 62, Noida, Uttar Pradesh - 201309",
  },
  {
    id: "SDJ-1047",
    date: "02 Dec 2026",
    customer: "Priya Verma",
    email: "priya.verma@example.com",
    phone: "9876501234",
    items: [
      { name: "Rose Agarbatti", quantity: 2, price: 245 },
      { name: "Pooja Thali Set", quantity: 1, price: 400 },
    ],
    total: 890,
    payment: "Pending",
    paymentMethod: "Cash on Delivery",
    status: "Placed",
    address: "House 18, Vaishali, Ghaziabad, Uttar Pradesh - 201010",
  },
  {
    id: "SDJ-1046",
    date: "01 Dec 2026",
    customer: "Rahul Mehta",
    email: "rahul.mehta@example.com",
    phone: "9812345670",
    items: [
      { name: "Sandalwood Dhoop", quantity: 3, price: 350 },
      { name: "Brass Pooja Diya", quantity: 2, price: 650 },
    ],
    total: 2350,
    payment: "Paid",
    paymentMethod: "Cashfree",
    status: "Shipped",
    address: "B-12, Raj Nagar, Ghaziabad, Uttar Pradesh - 201002",
  },
  {
    id: "SDJ-1045",
    date: "01 Dec 2026",
    customer: "Neha Gupta",
    email: "neha.gupta@example.com",
    phone: "9898989898",
    items: [
      { name: "Festival Pooja Kit", quantity: 1, price: 675 },
    ],
    total: 675,
    payment: "Paid",
    paymentMethod: "Razorpay",
    status: "Delivered",
    address: "C-45, Indirapuram, Ghaziabad, Uttar Pradesh - 201014",
  },
  {
    id: "SDJ-1044",
    date: "30 Nov 2026",
    customer: "Karan Singh",
    email: "karan.singh@example.com",
    phone: "9876123450",
    items: [
      { name: "Brass Bell", quantity: 1, price: 550 },
      { name: "Pooja Essentials Kit", quantity: 1, price: 750 },
    ],
    total: 1300,
    payment: "Paid",
    paymentMethod: "Cashfree",
    status: "Cancelled",
    address: "Sector 15, Rohini, Delhi - 110085",
  },
  {
    id: "SDJ-1043",
    date: "30 Nov 2026",
    customer: "Ananya Kapoor",
    email: "ananya.k@example.com",
    phone: "9765432109",
    items: [
      { name: "Brass Diya Set", quantity: 2, price: 800 },
    ],
    total: 1600,
    payment: "Pending",
    paymentMethod: "Cash on Delivery",
    status: "Placed",
    address: "Lajpat Nagar, New Delhi - 110024",
  },
  {
    id: "SDJ-1042",
    date: "29 Nov 2026",
    customer: "Vikram Joshi",
    email: "vikram.j@example.com",
    phone: "9898765432",
    items: [
      { name: "Incense Gift Box", quantity: 2, price: 450 },
    ],
    total: 900,
    payment: "Paid",
    paymentMethod: "Razorpay",
    status: "Delivered",
    address: "Andheri West, Mumbai, Maharashtra - 400053",
  },
];

const statusOptions = [
  "Placed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const formatCurrency = (amount) =>
  `₹${Number(amount).toLocaleString("en-IN")}`;

function AdminOrders() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [dateFilter, setDateFilter] = useState("All");

  const totalRevenue = orders
    .filter((order) => order.payment === "Paid" && order.status !== "Cancelled")
    .reduce((sum, order) => sum + order.total, 0);

  const pendingOrders = orders.filter(
    (order) => order.status === "Placed" || order.status === "Processing"
  ).length;

  const shippedOrders = orders.filter(
    (order) => order.status === "Shipped"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const query = search.toLowerCase();

      const matchesSearch =
        order.id.toLowerCase().includes(query) ||
        order.customer.toLowerCase().includes(query) ||
        order.phone.includes(query);

      const matchesStatus =
        activeFilter === "All" || order.status === activeFilter;

      const matchesDate =
        dateFilter === "All" || order.date === dateFilter;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [orders, search, activeFilter, dateFilter]);

  const updateOrderStatus = (id, status) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id ? { ...order, status } : order
      )
    );

    setSelectedOrder((prev) =>
      prev && prev.id === id ? { ...prev, status } : prev
    );
  };

  const updatePaymentStatus = (id, payment) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id ? { ...order, payment } : order
      )
    );

    setSelectedOrder((prev) =>
      prev && prev.id === id ? { ...prev, payment } : prev
    );
  };

  const statusClass = (status) =>
    status.toLowerCase().replaceAll(" ", "-");

  const filters = [
    "All",
    "Placed",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled",
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="admin-orders-page">

      {/* Page Heading */}
      <div className="orders-page-heading">
        <div>
          <div className="orders-breadcrumb">
            Sales <span>/</span> Orders
          </div>
          <h2>Order Management</h2>
          <p>
            Manage customer orders, payments and delivery status from one place.
          </p>
        </div>

        <button className="orders-export-btn" onClick={handlePrint}>
          <Printer size={18} />
          Print Orders
        </button>
      </div>

      {/* Statistics */}
      <section className="orders-stats-grid">
        <article className="orders-stat-card">
          <div className="orders-stat-icon">
            <ShoppingBag size={21} />
          </div>
          <div>
            <span>Total Orders</span>
            <h3>{orders.length}</h3>
            <small>All received orders</small>
          </div>
        </article>

        <article className="orders-stat-card">
          <div className="orders-stat-icon revenue-order-icon">
            <IndianRupee size={21} />
          </div>
          <div>
            <span>Paid Revenue</span>
            <h3>{formatCurrency(totalRevenue)}</h3>
            <small>From paid orders</small>
          </div>
        </article>

        <article className="orders-stat-card">
          <div className="orders-stat-icon pending-order-icon">
            <Clock size={21} />
          </div>
          <div>
            <span>Pending Orders</span>
            <h3>{pendingOrders}</h3>
            <small>Placed and processing</small>
          </div>
        </article>

        <article className="orders-stat-card">
          <div className="orders-stat-icon shipped-order-icon">
            <Truck size={21} />
          </div>
          <div>
            <span>Shipped Orders</span>
            <h3>{shippedOrders}</h3>
            <small>On the way to customers</small>
          </div>
        </article>
      </section>

      {/* Orders Table */}
      <section className="orders-main-panel">

        <div className="orders-panel-heading">
          <div>
            <h3>All Orders</h3>
            <p>View and manage all customer orders.</p>
          </div>

          <span className="orders-count-label">
            {filteredOrders.length} Orders
          </span>
        </div>

        {/* Search and Date Filter */}
        <div className="orders-toolbar">
          <div className="orders-search">
            <Search size={19} />
            <input
              type="search"
              placeholder="Search order ID, customer or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="orders-date-filter">
            <CalendarDays size={17} />
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            >
              <option value="All">All Dates</option>
              {[...new Set(orders.map((order) => order.date))].map((date) => (
                <option value={date} key={date}>
                  {date}
                </option>
              ))}
            </select>
            <ChevronDown size={15} />
          </div>
        </div>

        {/* Status Tabs */}
        <div className="orders-filter-tabs">
          {filters.map((filter) => {
            const count =
              filter === "All"
                ? orders.length
                : orders.filter((order) => order.status === filter).length;

            return (
              <button
                key={filter}
                className={activeFilter === filter ? "active" : ""}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
                <span>{count}</span>
              </button>
            );
          })}
        </div>

        {/* Orders Table */}
        <div className="orders-table-wrapper">
          <table className="admin-orders-list-table">
            <thead>
              <tr>
                <th>ORDER DETAILS</th>
                <th>CUSTOMER</th>
                <th>DATE</th>
                <th>AMOUNT</th>
                <th>PAYMENT</th>
                <th>ORDER STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <div className="order-id-cell">
                        <strong>#{order.id}</strong>
                        <span>{order.items.length} product(s)</span>
                      </div>
                    </td>

                    <td>
                      <div className="order-customer-cell">
                        <div className="order-customer-avatar">
                          {order.customer.charAt(0)}
                        </div>
                        <div>
                          <strong>{order.customer}</strong>
                          <span>{order.phone}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="order-date-cell">{order.date}</span>
                    </td>

                    <td>
                      <strong className="order-price-cell">
                        {formatCurrency(order.total)}
                      </strong>
                    </td>

                    <td>
                      <div className="order-payment-cell">
                        <span
                          className={`order-payment-status ${
                            order.payment === "Paid"
                              ? "payment-paid"
                              : "payment-pending"
                          }`}
                        >
                          {order.payment}
                        </span>
                        <small>{order.paymentMethod}</small>
                      </div>
                    </td>

                    <td>
                      <span
                        className={`order-status-badge status-${statusClass(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="order-view-btn"
                        onClick={() => setSelectedOrder(order)}
                        aria-label={`View order ${order.id}`}
                      >
                        <Eye size={17} />
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">
                    <div className="orders-empty-state">
                      <ShoppingBag size={35} />
                      <h3>No orders found</h3>
                      <p>Try changing your search or selected filters.</p>
                      <button
                        onClick={() => {
                          setSearch("");
                          setActiveFilter("All");
                          setDateFilter("All");
                        }}
                      >
                        Clear Filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="orders-table-footer">
          <span>
            Showing {filteredOrders.length} of {orders.length} orders
          </span>
          <span>Order management</span>
        </div>
      </section>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div
          className="order-details-overlay"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="order-details-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="order-modal-header">
              <div>
                <span className="order-modal-eyebrow">
                  ORDER INFORMATION
                </span>
                <h3>Order #{selectedOrder.id}</h3>
                <p>
                  Placed on {selectedOrder.date}
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                aria-label="Close order details"
              >
                <X size={21} />
              </button>
            </div>

            <div className="order-modal-body">

              {/* Customer Details */}
              <div className="order-detail-section">
                <h4>
                  <UserRound size={17} />
                  Customer Details
                </h4>

                <div className="order-customer-details">
                  <p>
                    <UserRound size={16} />
                    {selectedOrder.customer}
                  </p>
                  <p>
                    <Phone size={16} />
                    {selectedOrder.phone}
                  </p>
                  <p>
                    <Mail size={16} />
                    {selectedOrder.email}
                  </p>
                  <p>
                    <MapPin size={16} />
                    {selectedOrder.address}
                  </p>
                </div>
              </div>

              {/* Products */}
              <div className="order-detail-section">
                <h4>
                  <Package size={17} />
                  Ordered Products
                </h4>

                <div className="order-products-list">
                  {selectedOrder.items.map((item, index) => (
                    <div className="order-product-row" key={index}>
                      <div>
                        <strong>{item.name}</strong>
                        <span>Quantity: {item.quantity}</span>
                      </div>
                      <strong>
                        {formatCurrency(item.price * item.quantity)}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="order-grand-total">
                  <span>Total Amount</span>
                  <strong>{formatCurrency(selectedOrder.total)}</strong>
                </div>
              </div>

              {/* Payment */}
              <div className="order-detail-section">
                <h4>
                  <IndianRupee size={17} />
                  Payment Information
                </h4>

                <div className="order-payment-info">
                  <div>
                    <span>Payment Method</span>
                    <strong>{selectedOrder.paymentMethod}</strong>
                  </div>

                  <div>
                    <span>Payment Status</span>
                    <select
                      value={selectedOrder.payment}
                      onChange={(e) =>
                        updatePaymentStatus(
                          selectedOrder.id,
                          e.target.value
                        )
                      }
                    >
                      <option value="Paid">Paid</option>
                      <option value="Pending">Pending</option>
                      <option value="Refunded">Refunded</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Order Status */}
              <div className="order-detail-section">
                <h4>
                  <Truck size={17} />
                  Update Order Status
                </h4>

                <div className="order-status-update">
                  <select
                    value={selectedOrder.status}
                    onChange={(e) =>
                      updateOrderStatus(selectedOrder.id, e.target.value)
                    }
                  >
                    {statusOptions.map((status) => (
                      <option value={status} key={status}>
                        {status}
                      </option>
                    ))}
                  </select>

                  <span
                    className={`order-status-badge status-${statusClass(
                      selectedOrder.status
                    )}`}
                  >
                    {selectedOrder.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="order-modal-footer">
              <button
                className="order-modal-close-btn"
                onClick={() => setSelectedOrder(null)}
              >
                Close
              </button>

              <button
                className="order-modal-print-btn"
                onClick={handlePrint}
              >
                <Printer size={17} />
                Print Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminOrders;
