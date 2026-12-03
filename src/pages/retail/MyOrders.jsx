
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  Package,
  ShoppingBag,
  ChevronDown,
  ChevronUp,
  CalendarDays,
  CreditCard,
  MapPin,
  Truck,
  CheckCircle2,
  Clock3,
  XCircle,
  ArrowRight,
  ClipboardList,
} from "lucide-react";
// import "./MyOrders.css";

const filters = [
  "All Orders",
  "Placed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const getOrderStatus = (order) => {
  const status = String(order?.status || "Placed").toLowerCase();

  if (status.includes("cancel")) return "Cancelled";
  if (status.includes("deliver")) return "Delivered";
  if (status.includes("ship") || status.includes("transit")) return "Shipped";
  if (status.includes("process") || status.includes("confirm")) return "Processing";

  return "Placed";
};

const formatPrice = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

const getOrderDate = (order) => {
  if (!order?.orderDate) return "Date not available";
  return order.orderDate;
};

function MyOrders() {
  const [activeFilter, setActiveFilter] = useState("All Orders");
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedOrder, setExpandedOrder] = useState(null);

  const orders = useMemo(() => {
    let savedOrders = [];

    try {
      const parsed = JSON.parse(
        localStorage.getItem("sudhanjali_orders") || "[]"
      );
      if (Array.isArray(parsed)) savedOrders = parsed;
    } catch {
      savedOrders = [];
    }

    let lastOrder = null;

    try {
      lastOrder = JSON.parse(
        localStorage.getItem("sudhanjali_last_order") || "null"
      );
    } catch {
      lastOrder = null;
    }

    if (lastOrder) {
      const exists = savedOrders.some(
        (item) => item.orderNumber === lastOrder.orderNumber
      );

      if (!exists) savedOrders = [...savedOrders, lastOrder];
    }

    return [...savedOrders].sort((a, b) => {
      const dateA = new Date(a.createdAt || a.orderDate || 0).getTime();
      const dateB = new Date(b.createdAt || b.orderDate || 0).getTime();
      return dateB - dateA;
    });
  }, []);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const status = getOrderStatus(order);
      const matchesFilter =
        activeFilter === "All Orders" || status === activeFilter;

      const search = searchTerm.toLowerCase().trim();
      const matchesSearch =
        !search ||
        String(order.orderNumber || "").toLowerCase().includes(search) ||
        (order.items || []).some((item) =>
          String(item.name || "").toLowerCase().includes(search)
        );

      return matchesFilter && matchesSearch;
    });
  }, [orders, activeFilter, searchTerm]);

  const getStatusIcon = (status) => {
    if (status === "Delivered") return <CheckCircle2 size={15} />;
    if (status === "Shipped") return <Truck size={15} />;
    if (status === "Cancelled") return <XCircle size={15} />;
    if (status === "Processing") return <Package size={15} />;
    return <Clock3 size={15} />;
  };

  const toggleOrder = (orderNumber) => {
    setExpandedOrder((current) =>
      current === orderNumber ? null : orderNumber
    );
  };

  return (
    <main className="my-orders-page">
      <div className="my-orders-container">
        {/* Page Hero */}
        <motion.section
          className="my-orders-hero"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="orders-hero-content">
            <span className="orders-eyebrow">SUDHANJALI · YOUR ACCOUNT</span>
            <h1>
              My <span>Orders</span>
            </h1>
            <p>
              Keep track of your purchases and revisit your favourite
              spiritual essentials, all in one place.
            </p>
            <div className="orders-breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to="/account">My Account</Link>
              <span>/</span>
              <strong>My Orders</strong>
            </div>
          </div>

          <div className="orders-hero-art">
            <div className="orders-art-circle">
              <ShoppingBag size={53} strokeWidth={1.2} />
            </div>
            <span className="orders-art-spark spark-one">✦</span>
            <span className="orders-art-spark spark-two">✧</span>
          </div>
        </motion.section>

        {/* Overview */}
        <section className="orders-overview">
          <div className="orders-overview-card">
            <div className="overview-icon">
              <ClipboardList size={21} />
            </div>
            <div>
              <span>Total Orders</span>
              <strong>{orders.length}</strong>
            </div>
          </div>

          <div className="orders-overview-card">
            <div className="overview-icon">
              <Clock3 size={21} />
            </div>
            <div>
              <span>Processing</span>
              <strong>
                {orders.filter((o) => getOrderStatus(o) === "Processing").length}
              </strong>
            </div>
          </div>

          <div className="orders-overview-card">
            <div className="overview-icon">
              <Truck size={21} />
            </div>
            <div>
              <span>Shipped</span>
              <strong>
                {orders.filter((o) => getOrderStatus(o) === "Shipped").length}
              </strong>
            </div>
          </div>

          <div className="orders-overview-card">
            <div className="overview-icon">
              <CheckCircle2 size={21} />
            </div>
            <div>
              <span>Delivered</span>
              <strong>
                {orders.filter((o) => getOrderStatus(o) === "Delivered").length}
              </strong>
            </div>
          </div>
        </section>

        {/* Orders Listing */}
        <section className="orders-listing-section">
          <div className="orders-listing-heading">
            <div>
              <span className="orders-section-kicker">ORDER HISTORY</span>
              <h2>Your Purchases</h2>
              <p>View and manage your recent orders.</p>
            </div>
            <Link to="/shop" className="orders-shop-link">
              <ShoppingBag size={17} />
              Shop More
            </Link>
          </div>

          {/* Search */}
          <div className="orders-toolbar">
            <div className="orders-search">
              <Search size={19} />
              <input
                type="text"
                placeholder="Search by order number or product..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Filters */}
          <div className="orders-filter-list">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={activeFilter === filter ? "active" : ""}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Orders */}
          <div className="orders-results">
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order, index) => {
                const status = getOrderStatus(order);
                const orderNumber = order.orderNumber || `SUD-${index + 1}`;
                const items = order.items || [];
                const isExpanded = expandedOrder === orderNumber;
                const customer = order.customer || {};

                return (
                  <motion.article
                    className="my-order-card"
                    key={orderNumber}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: index * 0.04 }}
                  >
                    <div className="my-order-top">
                      <div className="my-order-reference">
                        <span>ORDER NUMBER</span>
                        <strong>{orderNumber}</strong>
                      </div>

                      <div className={`order-status status-${status.toLowerCase()}`}>
                        {getStatusIcon(status)}
                        {status}
                      </div>
                    </div>

                    <div className="my-order-meta">
                      <div>
                        <CalendarDays size={16} />
                        <span>Ordered on</span>
                        <strong>{getOrderDate(order)}</strong>
                      </div>
                      <div>
                        <CreditCard size={16} />
                        <span>Payment</span>
                        <strong>{order.paymentMethod || "Not specified"}</strong>
                      </div>
                    </div>

                    <div className="my-order-products">
                      {items.slice(0, 2).map((item, itemIndex) => (
                        <div
                          className="my-order-product"
                          key={item.productId || itemIndex}
                        >
                          <div className="my-order-product-image">
                            {item.image ? (
                              <img src={item.image} alt={item.name || "Product"} />
                            ) : (
                              <Package size={23} />
                            )}
                          </div>
                          <div className="my-order-product-info">
                            <strong>{item.name || "Product"}</strong>
                            <span>Qty: {item.quantity || 1}</span>
                          </div>
                          <strong className="my-order-item-price">
                            {formatPrice(
                              Number(item.price || 0) * Number(item.quantity || 1)
                            )}
                          </strong>
                        </div>
                      ))}

                      {items.length > 2 && (
                        <p className="more-items-text">
                          + {items.length - 2} more items in this order
                        </p>
                      )}

                      {items.length === 0 && (
                        <p className="more-items-text">
                          Product details are not available for this order.
                        </p>
                      )}
                    </div>

                    <div className="my-order-bottom">
                      <div className="my-order-total">
                        <span>Total Amount</span>
                        <strong>{formatPrice(order.total)}</strong>
                      </div>

                      <button
                        type="button"
                        className="view-order-btn"
                        onClick={() => toggleOrder(orderNumber)}
                      >
                        {isExpanded ? "Hide Details" : "View Details"}
                        {isExpanded ? (
                          <ChevronUp size={17} />
                        ) : (
                          <ChevronDown size={17} />
                        )}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="expanded-order-details">
                        <h3>Order Details</h3>

                        <div className="expanded-detail-row">
                          <span>Order Reference</span>
                          <strong>{orderNumber}</strong>
                        </div>

                        <div className="expanded-detail-row">
                          <span>Payment Method</span>
                          <strong>{order.paymentMethod || "Not specified"}</strong>
                        </div>

                        <div className="expanded-detail-row">
                          <span>Order Status</span>
                          <strong>{status}</strong>
                        </div>

                        <div className="expanded-address">
                          <div>
                            <MapPin size={17} />
                            <strong>Delivery Address</strong>
                          </div>
                          <p>{customer.fullName || "Customer"}</p>
                          <p>{customer.address || "Address not available"}</p>
                          <p>
                            {[customer.city, customer.state, customer.pincode]
                              .filter(Boolean)
                              .join(", ")}
                          </p>
                          {customer.phone && <p>Mobile: {customer.phone}</p>}
                        </div>

                        <div className="expanded-order-note">
                          <Package size={17} />
                          <span>
                            Live tracking and delivery updates will be available
                            after backend and shipping integration.
                          </span>
                        </div>
                      </div>
                    )}
                  </motion.article>
                );
              })
            ) : (
              <div className="orders-empty-state">
                <div className="empty-orders-icon">
                  <Package size={38} />
                </div>
                <h3>
                  {orders.length === 0
                    ? "No Orders Yet"
                    : "No Matching Orders"}
                </h3>
                <p>
                  {orders.length === 0
                    ? "You haven't placed any orders yet. Explore our collection of pooja essentials and find something special."
                    : "Try changing your search or selecting another order status."}
                </p>
                {orders.length === 0 && (
                  <Link to="/shop" className="empty-shop-btn">
                    Explore Products <ArrowRight size={17} />
                  </Link>
                )}
              </div>
            )}
          </div>
        </section>

        <div className="orders-help-note">
          <div className="orders-help-icon">
            <Truck size={22} />
          </div>
          <div>
            <strong>Need help with your order?</strong>
            <p>Our team is here to help you with your shopping experience.</p>
          </div>
          <Link to="/contact">Contact Us <ArrowRight size={16} /></Link>
        </div>
      </div>
    </main>
  );
}

export default MyOrders;
