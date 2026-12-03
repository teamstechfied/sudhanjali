
import React, { useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  ShoppingBag,
  IndianRupee,
  Search,
  Eye,
  X,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  Package,
  ChevronDown,
} from "lucide-react";
import "./AdminStyle.css";

const initialCustomers = [
  {
    id: "CUS-1001",
    name: "Priya Sharma",
    email: "priya.sharma@gmail.com",
    phone: "+91 98765 43210",
    city: "Delhi",
    state: "Delhi",
    joined: "2026-11-25",
    orders: 8,
    spent: 4850,
    status: "Active",
    address: "House No. 24, Lajpat Nagar, New Delhi",
    recentOrders: [
      { id: "SDJ-1048", date: "2026-12-01", amount: 1250, status: "Delivered" },
      { id: "SDJ-1029", date: "2026-11-18", amount: 850, status: "Delivered" },
    ],
  },
  {
    id: "CUS-1002",
    name: "Rahul Verma",
    email: "rahul.verma@gmail.com",
    phone: "+91 98123 45678",
    city: "Noida",
    state: "Uttar Pradesh",
    joined: "2026-11-22",
    orders: 5,
    spent: 3200,
    status: "Active",
    address: "Sector 62, Noida, Uttar Pradesh",
    recentOrders: [
      { id: "SDJ-1045", date: "2026-11-30", amount: 950, status: "Shipped" },
      { id: "SDJ-1018", date: "2026-11-12", amount: 750, status: "Delivered" },
    ],
  },
  {
    id: "CUS-1003",
    name: "Ananya Gupta",
    email: "ananya.gupta@gmail.com",
    phone: "+91 99887 76655",
    city: "Jaipur",
    state: "Rajasthan",
    joined: "2026-11-19",
    orders: 3,
    spent: 1780,
    status: "Active",
    address: "Vaishali Nagar, Jaipur, Rajasthan",
    recentOrders: [
      { id: "SDJ-1038", date: "2026-11-27", amount: 680, status: "Delivered" },
    ],
  },
  {
    id: "CUS-1004",
    name: "Amit Singh",
    email: "amit.singh@gmail.com",
    phone: "+91 97654 32109",
    city: "Lucknow",
    state: "Uttar Pradesh",
    joined: "2026-11-15",
    orders: 0,
    spent: 0,
    status: "Inactive",
    address: "Gomti Nagar, Lucknow, Uttar Pradesh",
    recentOrders: [],
  },
  {
    id: "CUS-1005",
    name: "Neha Agarwal",
    email: "neha.agarwal@gmail.com",
    phone: "+91 98989 12345",
    city: "Mumbai",
    state: "Maharashtra",
    joined: "2026-11-10",
    orders: 12,
    spent: 7650,
    status: "Active",
    address: "Andheri West, Mumbai, Maharashtra",
    recentOrders: [
      { id: "SDJ-1032", date: "2026-11-25", amount: 1850, status: "Delivered" },
      { id: "SDJ-1009", date: "2026-11-08", amount: 1200, status: "Delivered" },
    ],
  },
  {
    id: "CUS-1006",
    name: "Karan Mehta",
    email: "karan.mehta@gmail.com",
    phone: "+91 91234 56780",
    city: "Gurugram",
    state: "Haryana",
    joined: "2026-11-05",
    orders: 2,
    spent: 1100,
    status: "Active",
    address: "Sector 45, Gurugram, Haryana",
    recentOrders: [
      { id: "SDJ-1020", date: "2026-11-16", amount: 550, status: "Delivered" },
    ],
  },
];

const formatPrice = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

function AdminCustomers() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        customer.name.toLowerCase().includes(searchText) ||
        customer.email.toLowerCase().includes(searchText) ||
        customer.phone.toLowerCase().includes(searchText) ||
        customer.id.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || customer.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [customers, search, statusFilter]);

  const totalCustomers = customers.length;
  const activeCustomers = customers.filter(
    (customer) => customer.status === "Active"
  ).length;
  const totalOrders = customers.reduce(
    (total, customer) => total + customer.orders,
    0
  );
  const totalRevenue = customers.reduce(
    (total, customer) => total + customer.spent,
    0
  );

  const toggleCustomerStatus = (customerId) => {
    setCustomers((previous) =>
      previous.map((customer) =>
        customer.id === customerId
          ? {
              ...customer,
              status: customer.status === "Active" ? "Inactive" : "Active",
            }
          : customer
      )
    );

    setSelectedCustomer((previous) =>
      previous?.id === customerId
        ? {
            ...previous,
            status: previous.status === "Active" ? "Inactive" : "Active",
          }
        : previous
    );
  };

  return (
    <div className="admin-content customers-page">
      <div className="customers-page-header">
        <div>
          <span className="customers-eyebrow">CUSTOMER MANAGEMENT</span>
          <h1>Customers</h1>
          <p>View and manage your Sudhanjali store customers.</p>
        </div>
      </div>

      <div className="customers-stats-grid">
        <div className="customer-stat-card">
          <div className="customer-stat-icon">
            <Users size={21} />
          </div>
          <div>
            <span>Total Customers</span>
            <h3>{totalCustomers}</h3>
            <small>Registered customers</small>
          </div>
        </div>

        <div className="customer-stat-card">
          <div className="customer-stat-icon">
            <UserCheck size={21} />
          </div>
          <div>
            <span>Active Customers</span>
            <h3>{activeCustomers}</h3>
            <small>Currently active</small>
          </div>
        </div>

        <div className="customer-stat-card">
          <div className="customer-stat-icon">
            <ShoppingBag size={21} />
          </div>
          <div>
            <span>Total Orders</span>
            <h3>{totalOrders}</h3>
            <small>Orders placed</small>
          </div>
        </div>

        <div className="customer-stat-card">
          <div className="customer-stat-icon">
            <IndianRupee size={21} />
          </div>
          <div>
            <span>Customer Revenue</span>
            <h3>{formatPrice(totalRevenue)}</h3>
            <small>Total demo purchase value</small>
          </div>
        </div>
      </div>

      <div className="customers-table-card">
        <div className="customers-table-heading">
          <div>
            <h2>All Customers</h2>
            <p>Manage customer information and account status.</p>
          </div>
          <span className="customers-count">
            {filteredCustomers.length} Customers
          </span>
        </div>

        <div className="customers-toolbar">
          <div className="customers-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search name, email, phone or customer ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="customers-filter">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            <ChevronDown size={16} />
          </div>
        </div>

        <div className="customers-table-wrapper">
          <table className="customers-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Contact Details</th>
                <th>Location</th>
                <th>Orders</th>
                <th>Total Spent</th>
                <th>Joined Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <div className="customer-name-cell">
                        <div className="customer-avatar">
                          {customer.name.charAt(0)}
                        </div>
                        <div>
                          <strong>{customer.name}</strong>
                          <small>{customer.id}</small>
                        </div>
                      </div>
                    </td>

                    <td>
                      <div className="customer-contact-cell">
                        <span>{customer.email}</span>
                        <small>{customer.phone}</small>
                      </div>
                    </td>

                    <td>
                      <div className="customer-location-cell">
                        <span>{customer.city}</span>
                        <small>{customer.state}</small>
                      </div>
                    </td>

                    <td>
                      <strong className="customer-order-number">
                        {customer.orders}
                      </strong>
                    </td>

                    <td>
                      <strong className="customer-spent">
                        {formatPrice(customer.spent)}
                      </strong>
                    </td>

                    <td>{formatDate(customer.joined)}</td>

                    <td>
                      <span
                        className={`customer-status ${
                          customer.status === "Active" ? "active" : "inactive"
                        }`}
                      >
                        {customer.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="customer-view-btn"
                        onClick={() => setSelectedCustomer(customer)}
                        title="View customer"
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8">
                    <div className="customers-empty">
                      <Users size={30} />
                      <strong>No customers found</strong>
                      <span>Try changing your search or status filter.</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedCustomer && (
        <div
          className="customer-modal-overlay"
          onClick={() => setSelectedCustomer(null)}
        >
          <div
            className="customer-details-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="customer-modal-header">
              <div>
                <span>CUSTOMER PROFILE</span>
                <h2>Customer Details</h2>
              </div>
              <button
                className="customer-modal-close"
                onClick={() => setSelectedCustomer(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="customer-profile-top">
              <div className="customer-profile-avatar">
                {selectedCustomer.name.charAt(0)}
              </div>
              <div>
                <h3>{selectedCustomer.name}</h3>
                <span>{selectedCustomer.id}</span>
                <div>
                  <span
                    className={`customer-status ${
                      selectedCustomer.status === "Active"
                        ? "active"
                        : "inactive"
                    }`}
                  >
                    {selectedCustomer.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="customer-detail-grid">
              <div className="customer-detail-item">
                <Mail size={17} />
                <div>
                  <small>Email Address</small>
                  <strong>{selectedCustomer.email}</strong>
                </div>
              </div>

              <div className="customer-detail-item">
                <Phone size={17} />
                <div>
                  <small>Phone Number</small>
                  <strong>{selectedCustomer.phone}</strong>
                </div>
              </div>

              <div className="customer-detail-item">
                <MapPin size={17} />
                <div>
                  <small>Address</small>
                  <strong>{selectedCustomer.address}</strong>
                </div>
              </div>

              <div className="customer-detail-item">
                <CalendarDays size={17} />
                <div>
                  <small>Joined On</small>
                  <strong>{formatDate(selectedCustomer.joined)}</strong>
                </div>
              </div>
            </div>

            <div className="customer-modal-summary">
              <div>
                <Package size={18} />
                <span>Total Orders</span>
                <strong>{selectedCustomer.orders}</strong>
              </div>
              <div>
                <IndianRupee size={18} />
                <span>Total Spent</span>
                <strong>{formatPrice(selectedCustomer.spent)}</strong>
              </div>
            </div>

            <div className="customer-recent-orders">
              <h3>Recent Orders</h3>

              {selectedCustomer.recentOrders.length > 0 ? (
                selectedCustomer.recentOrders.map((order) => (
                  <div className="customer-recent-order" key={order.id}>
                    <div>
                      <strong>{order.id}</strong>
                      <small>{formatDate(order.date)}</small>
                    </div>
                    <div>
                      <strong>{formatPrice(order.amount)}</strong>
                      <small>{order.status}</small>
                    </div>
                  </div>
                ))
              ) : (
                <p className="customer-no-orders">
                  This customer has not placed any orders yet.
                </p>
              )}
            </div>

            <div className="customer-modal-footer">
              <button
                className="customer-status-action"
                onClick={() => toggleCustomerStatus(selectedCustomer.id)}
              >
                {selectedCustomer.status === "Active"
                  ? "Mark as Inactive"
                  : "Mark as Active"}
              </button>
              <button
                className="customer-done-btn"
                onClick={() => setSelectedCustomer(null)}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminCustomers;
