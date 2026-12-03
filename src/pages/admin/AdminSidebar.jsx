import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Tags,
  Boxes,
  FileText,
  BarChart3,
  Settings,
  ArrowUpRight,
  MoreHorizontal,
  X,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/admin" },
  { label: "Products", icon: Package, path: "/admin/products" },
  { label: "Categories", icon: Tags, path: "/admin/categories" },
  { label: "Orders", icon: ShoppingBag, path: "/admin/orders", count: "8" },
  { label: "Customers", icon: Users, path: "/admin/customers" },
  { label: "Inventory", icon: Boxes, path: "/admin/inventory" },
  { label: "Blogs", icon: FileText, path: "/admin/blogs" },
  { label: "Reports", icon: BarChart3, path: "/admin/reports" },
];

function AdminSidebar({ sidebarOpen, setSidebarOpen }) {
  const location = useLocation();

  return (
    <>
      {sidebarOpen && (
        <div
          className="admin-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`admin-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="admin-brand">
          <div className="admin-brand-mark">S</div>

          <div>
            <h2>Sudhanjali</h2>
            <span>ADMIN PANEL</span>
          </div>

          <button
            className="sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">MAIN MENU</div>

        <nav className="admin-navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            const isActive =
              item.path === "/admin"
                ? location.pathname === "/admin"
                : location.pathname === item.path ||
                  location.pathname.startsWith(`${item.path}/`);

            return (
              <Link
                to={item.path}
                key={item.label}
                className={`admin-nav-link ${isActive ? "active" : ""}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{item.label}</span>
                {item.count && <small>{item.count}</small>}
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help-card">
            <div className="help-icon">✦</div>
            <h4>Need assistance?</h4>
            <p>Keep your store running smoothly.</p>
            <Link to="/contact">
              Contact support <ArrowUpRight size={14} />
            </Link>
          </div>

          <Link
            to="/admin/settings"
            className={`admin-nav-link settings-link ${
              location.pathname.startsWith("/admin/settings") ? "active" : ""
            }`}
            onClick={() => setSidebarOpen(false)}
          >
            <Settings size={19} />
            <span>Settings</span>
          </Link>

          <div className="admin-profile">
            <div className="admin-avatar">SA</div>

            <div className="admin-profile-info">
              <strong>Store Admin</strong>
              <span>Administrator</span>
            </div>

            <MoreHorizontal size={20} />
          </div>
        </div>
      </aside>
    </>
  );
}

export default AdminSidebar;