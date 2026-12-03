import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import {
  Search,
  Bell,
  Menu,
  CalendarDays,
} from "lucide-react";

import AdminSidebar from "../pages/admin/AdminSidebar";
import "../pages/admin/AdminStyle.css";

const pageTitles = {
  "/admin": "Dashboard Overview",
  "/admin/products": "Products Management",
  "/admin/categories": "Categories Management",
  "/admin/orders": "Orders Management",
  "/admin/customers": "Customers Management",
  "/admin/inventory": "Inventory Management",
  "/admin/blogs": "Blogs Management",
  "/admin/reports": "Reports & Analytics",
  "/admin/settings": "Store Settings",
};

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const pageTitle =
    pageTitles[location.pathname] ||
    Object.entries(pageTitles).find(
      ([path]) =>
        path !== "/admin" && location.pathname.startsWith(`${path}/`)
    )?.[1] ||
    "Admin Panel";

  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="admin-dashboard">
      <AdminSidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <main className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              className="mobile-menu-button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={23} />
            </button>

            <div>
              <div className="admin-breadcrumb">
                Pages / {pageTitle}
              </div>
              {/* <h1>{pageTitle}</h1> */}
            </div>
          </div>

          <div className="admin-topbar-actions">
            <label className="admin-search">
              <Search size={18} />
              <input type="search" placeholder="Search anything..." />
              <kbd>⌘ K</kbd>
            </label>

            <button
              className="admin-icon-button notification-button"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <i />
            </button>

            <div className="topbar-date">
              <CalendarDays size={17} />
              <span>{today}</span>
            </div>
          </div>
        </header>

        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;