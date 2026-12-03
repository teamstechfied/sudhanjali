
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  UserRound,
  Package,
  Heart,
  MapPin,
  Settings,
  LogOut,
  ChevronRight,
  Edit3,
  ShieldCheck,
  ShoppingBag,
  Plus,
  Trash2,
  X,
  Check,
  Mail,
  Phone,
  CalendarDays,
  ArrowRight,
  CircleUserRound,
} from "lucide-react";


const MyAccount = () => {
  const [activeSection, setActiveSection] = useState("overview");
  const [isEditing, setIsEditing] = useState(false);
  const [showAddressForm, setShowAddressForm] = useState(false);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    birthday: "",
  });

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    house: "",
    area: "",
    city: "",
    state: "",
    pincode: "",
    type: "Home",
  });

  const [addresses, setAddresses] = useState([]);
  const [message, setMessage] = useState("");

  const menuItems = [
    { id: "overview", label: "Overview", icon: <CircleUserRound /> },
    { id: "profile", label: "My Profile", icon: <UserRound /> },
    { id: "orders", label: "My Orders", icon: <Package /> },
    { id: "addresses", label: "My Addresses", icon: <MapPin /> },
    { id: "wishlist", label: "My Wishlist", icon: <Heart /> },
    { id: "settings", label: "Account Settings", icon: <Settings /> },
  ];

  const updateProfile = (e) => {
    e.preventDefault();
    setIsEditing(false);
    setMessage("Profile details updated in this preview.");
  };

  const saveAddress = (e) => {
    e.preventDefault();

    setAddresses((prev) => [
      ...prev,
      { ...address, id: Date.now() },
    ]);

    setAddress({
      name: "",
      phone: "",
      house: "",
      area: "",
      city: "",
      state: "",
      pincode: "",
      type: "Home",
    });

    setShowAddressForm(false);
    setMessage("Address added in this preview.");
  };

  const deleteAddress = (id) => {
    setAddresses((prev) => prev.filter((item) => item.id !== id));
  };

  const selectSection = (section) => {
    setActiveSection(section);
    setMessage("");
    setIsEditing(false);
    setShowAddressForm(false);
  };

  const renderOverview = () => (
    <>
      <div className="account-welcome-card">
        <div className="account-welcome-copy">
          <span className="account-kicker">YOUR PERSONAL SPACE</span>
          <h2>
            Welcome to <em>your account.</em>
          </h2>
          <p>
            Manage your personal details, keep track of your orders and make
            your shopping experience easier.
          </p>
          <button
            className="account-outline-btn"
            onClick={() => selectSection("profile")}
          >
            View My Profile <ArrowRight size={17} />
          </button>
        </div>
        <div className="account-welcome-art">
          <div className="account-art-circle">
            <UserRound size={70} strokeWidth={1} />
          </div>
          <span className="account-art-om">ॐ</span>
          <span className="account-art-spark">✦</span>
        </div>
      </div>

      <div className="account-stat-grid">
        <button
          className="account-stat-card"
          onClick={() => selectSection("orders")}
        >
          <span className="account-stat-icon"><Package /></span>
          <span className="account-stat-info">
            <strong>My Orders</strong>
            <small>View your purchases</small>
          </span>
          <ChevronRight />
        </button>

        <button
          className="account-stat-card"
          onClick={() => selectSection("wishlist")}
        >
          <span className="account-stat-icon"><Heart /></span>
          <span className="account-stat-info">
            <strong>My Wishlist</strong>
            <small>Your saved favourites</small>
          </span>
          <ChevronRight />
        </button>

        <button
          className="account-stat-card"
          onClick={() => selectSection("addresses")}
        >
          <span className="account-stat-icon"><MapPin /></span>
          <span className="account-stat-info">
            <strong>My Addresses</strong>
            <small>Manage delivery addresses</small>
          </span>
          <ChevronRight />
        </button>
      </div>

      <div className="account-section-card">
        <div className="account-card-heading">
          <div>
            <span className="account-kicker">ACCOUNT INFORMATION</span>
            <h3>Personal Details</h3>
          </div>
          <button
            className="account-text-btn"
            onClick={() => selectSection("profile")}
          >
            Edit Profile <Edit3 size={16} />
          </button>
        </div>

        <div className="account-personal-grid">
          <div className="account-personal-item">
            <span><UserRound /> Full Name</span>
            <strong>{profile.name || "Not added yet"}</strong>
          </div>
          <div className="account-personal-item">
            <span><Mail /> Email Address</span>
            <strong>{profile.email || "Not added yet"}</strong>
          </div>
          <div className="account-personal-item">
            <span><Phone /> Mobile Number</span>
            <strong>{profile.phone || "Not added yet"}</strong>
          </div>
          <div className="account-personal-item">
            <span><CalendarDays /> Date of Birth</span>
            <strong>{profile.birthday || "Not added yet"}</strong>
          </div>
        </div>
      </div>

      <div className="account-help-card">
        <div className="account-help-icon"><ShieldCheck /></div>
        <div>
          <h3>Your account, your control.</h3>
          <p>
            Keep your contact details and delivery information up to date
            for a smoother shopping experience.
          </p>
        </div>
        <Link to="/contact">Need Help? <ArrowRight size={16} /></Link>
      </div>
    </>
  );

  const renderProfile = () => (
    <div className="account-section-card account-main-card">
      <div className="account-card-heading">
        <div>
          <span className="account-kicker">PERSONAL INFORMATION</span>
          <h3>My Profile</h3>
          <p>Keep your personal details up to date.</p>
        </div>
        {!isEditing && (
          <button
            className="account-edit-btn"
            onClick={() => setIsEditing(true)}
          >
            <Edit3 size={17} /> Edit Details
          </button>
        )}
      </div>

      <form className="account-profile-form" onSubmit={updateProfile}>
        <div className="account-form-grid">
          <div className="account-form-field">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={profile.name}
              disabled={!isEditing}
              onChange={(e) =>
                setProfile({ ...profile, name: e.target.value })
              }
            />
          </div>

          <div className="account-form-field">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={profile.email}
              disabled={!isEditing}
              onChange={(e) =>
                setProfile({ ...profile, email: e.target.value })
              }
            />
          </div>

          <div className="account-form-field">
            <label>Mobile Number</label>
            <input
              type="tel"
              placeholder="Enter your mobile number"
              value={profile.phone}
              disabled={!isEditing}
              onChange={(e) =>
                setProfile({ ...profile, phone: e.target.value })
              }
            />
          </div>

          <div className="account-form-field">
            <label>Date of Birth</label>
            <input
              type="date"
              value={profile.birthday}
              disabled={!isEditing}
              onChange={(e) =>
                setProfile({ ...profile, birthday: e.target.value })
              }
            />
          </div>
        </div>

        {isEditing && (
          <div className="account-form-actions">
            <button
              type="button"
              className="account-cancel-btn"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </button>
            <button type="submit" className="account-save-btn">
              <Check size={17} /> Save Changes
            </button>
          </div>
        )}
      </form>

      <div className="account-security-note">
        <ShieldCheck />
        <p>
          Your personal information should be kept accurate and secure.
          Never share your account verification codes with anyone.
        </p>
      </div>
    </div>
  );

  const renderAddresses = () => (
    <div className="account-section-card account-main-card">
      <div className="account-card-heading">
        <div>
          <span className="account-kicker">DELIVERY INFORMATION</span>
          <h3>My Addresses</h3>
          <p>Manage the addresses where you receive your orders.</p>
        </div>
        <button
          className="account-edit-btn"
          onClick={() => setShowAddressForm(!showAddressForm)}
        >
          {showAddressForm ? <X size={17} /> : <Plus size={17} />}
          {showAddressForm ? "Close" : "Add Address"}
        </button>
      </div>

      {showAddressForm && (
        <form className="account-address-form" onSubmit={saveAddress}>
          <h4>Add a New Address</h4>
          <div className="account-form-grid">
            <div className="account-form-field">
              <label>Full Name</label>
              <input
                required
                value={address.name}
                onChange={(e) => setAddress({ ...address, name: e.target.value })}
                placeholder="Recipient name"
              />
            </div>
            <div className="account-form-field">
              <label>Mobile Number</label>
              <input
                required
                type="tel"
                maxLength={10}
                value={address.phone}
                onChange={(e) =>
                  setAddress({
                    ...address,
                    phone: e.target.value.replace(/\D/g, ""),
                  })
                }
                placeholder="10-digit mobile number"
              />
            </div>
            <div className="account-form-field">
              <label>House / Flat / Building</label>
              <input
                required
                value={address.house}
                onChange={(e) => setAddress({ ...address, house: e.target.value })}
                placeholder="House or flat number"
              />
            </div>
            <div className="account-form-field">
              <label>Area / Street</label>
              <input
                required
                value={address.area}
                onChange={(e) => setAddress({ ...address, area: e.target.value })}
                placeholder="Street, area or locality"
              />
            </div>
            <div className="account-form-field">
              <label>City</label>
              <input
                required
                value={address.city}
                onChange={(e) => setAddress({ ...address, city: e.target.value })}
                placeholder="City"
              />
            </div>
            <div className="account-form-field">
              <label>State</label>
              <input
                required
                value={address.state}
                onChange={(e) => setAddress({ ...address, state: e.target.value })}
                placeholder="State"
              />
            </div>
            <div className="account-form-field">
              <label>PIN Code</label>
              <input
                required
                maxLength={6}
                inputMode="numeric"
                value={address.pincode}
                onChange={(e) =>
                  setAddress({
                    ...address,
                    pincode: e.target.value.replace(/\D/g, ""),
                  })
                }
                placeholder="6-digit PIN code"
              />
            </div>
            <div className="account-form-field">
              <label>Address Type</label>
              <select
                value={address.type}
                onChange={(e) => setAddress({ ...address, type: e.target.value })}
              >
                <option>Home</option>
                <option>Work</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <button type="submit" className="account-save-btn">
            <Check size={17} /> Save Address
          </button>
        </form>
      )}

      {addresses.length === 0 ? (
        <div className="account-empty-state">
          <div className="account-empty-icon"><MapPin /></div>
          <h4>No addresses added yet</h4>
          <p>Add a delivery address to make your checkout quicker and easier.</p>
          <button
            className="account-save-btn"
            onClick={() => setShowAddressForm(true)}
          >
            <Plus size={17} /> Add Your First Address
          </button>
        </div>
      ) : (
        <div className="account-address-grid">
          {addresses.map((item) => (
            <div className="account-address-card" key={item.id}>
              <div className="account-address-top">
                <span><MapPin size={17} /> {item.type}</span>
                <button
                  type="button"
                  onClick={() => deleteAddress(item.id)}
                  aria-label="Delete address"
                >
                  <Trash2 size={17} />
                </button>
              </div>
              <h4>{item.name}</h4>
              <p>
                {item.house}, {item.area}, {item.city}, {item.state} - {item.pincode}
              </p>
              <span className="account-address-phone">
                <Phone size={15} /> {item.phone}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderEmptyState = (section) => {
    const isOrders = section === "orders";
    const isWishlist = section === "wishlist";

    return (
      <div className="account-section-card account-main-card">
        <div className="account-card-heading">
          <div>
            <span className="account-kicker">YOUR SUDHANJALI</span>
            <h3>{isOrders ? "My Orders" : isWishlist ? "My Wishlist" : "Account Settings"}</h3>
            <p>
              {isOrders
                ? "View and manage your shopping orders."
                : isWishlist
                ? "Keep your favourite products close."
                : "Manage your account preferences."}
            </p>
          </div>
        </div>

        {isOrders || isWishlist ? (
          <div className="account-empty-state">
            <div className="account-empty-icon">
              {isOrders ? <Package /> : <Heart />}
            </div>
            <h4>{isOrders ? "No orders yet" : "Your wishlist is waiting"}</h4>
            <p>
              {isOrders
                ? "You haven't placed any orders yet. Explore our collection and find something special."
                : "You haven't saved any favourites yet. Browse our collection and save products you love."}
            </p>
            <Link to="/shop" className="account-save-btn">
              Explore Products <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
          <div className="account-settings-list">
            <div>
              <span className="account-settings-icon"><ShieldCheck /></span>
              <span>
                <strong>Privacy & Security</strong>
                <small>Review how your information is handled.</small>
              </span>
              <Link to="/privacy-policy"><ChevronRight /></Link>
            </div>
            <div>
              <span className="account-settings-icon"><FileTextIcon /></span>
              <span>
                <strong>Terms & Conditions</strong>
                <small>Read the terms of using our platform.</small>
              </span>
              <Link to="/terms-conditions"><ChevronRight /></Link>
            </div>
            <div>
              <span className="account-settings-icon"><Mail /></span>
              <span>
                <strong>Customer Support</strong>
                <small>Get help with your account.</small>
              </span>
              <Link to="/contact"><ChevronRight /></Link>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <main className="my-account-page">
      <div className="account-breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={15} />
        <span>My Account</span>
      </div>

      <div className="account-page-heading">
        <div>
          <span className="account-kicker">YOUR PERSONAL DASHBOARD</span>
          <h1>My <em>Account</em></h1>
          <p>Everything you need, all in one place.</p>
        </div>
        <div className="account-heading-decoration">ॐ</div>
      </div>

      <div className="account-dashboard">
        <aside className="account-sidebar">
          <div className="account-sidebar-profile">
            <div className="account-avatar">
              <UserRound size={34} />
            </div>
            <div>
              <strong>{profile.name || "Welcome!"}</strong>
              <span>{profile.email || "Your Sudhanjali account"}</span>
            </div>
          </div>

          <span className="account-menu-heading">MY ACCOUNT</span>

          <nav className="account-menu">
            {menuItems.map((item) => (
              <button
                type="button"
                key={item.id}
                className={activeSection === item.id ? "active" : ""}
                onClick={() => selectSection(item.id)}
              >
                {item.icon}
                <span>{item.label}</span>
                <ChevronRight className="account-menu-arrow" size={17} />
              </button>
            ))}
          </nav>

          <div className="account-sidebar-help">
            <ShieldCheck size={22} />
            <strong>Need assistance?</strong>
            <p>We're here to help with your shopping experience.</p>
            <Link to="/contact">Contact Support <ArrowRight size={15} /></Link>
          </div>

          <button
            className="account-logout-btn"
            type="button"
            onClick={() => setMessage("Connect your authentication system to enable logout.")}
          >
            <LogOut size={18} /> Sign Out
          </button>
        </aside>

        <section className="account-main-content">
          {message && (
            <div className="account-message" role="status">
              <CheckCircle2Icon /> {message}
              <button onClick={() => setMessage("")} aria-label="Dismiss">
                <X size={17} />
              </button>
            </div>
          )}

          {activeSection === "overview" && renderOverview()}
          {activeSection === "profile" && renderProfile()}
          {activeSection === "addresses" && renderAddresses()}
          {(activeSection === "orders" ||
            activeSection === "wishlist" ||
            activeSection === "settings") &&
            renderEmptyState(activeSection)}
        </section>
      </div>

      <div className="account-bottom-banner">
        <div>
          <ShoppingBag size={25} />
          <span>Looking for something special?</span>
        </div>
        <Link to="/shop">Continue Shopping <ArrowRight size={17} /></Link>
      </div>
    </main>
  );
};

const FileTextIcon = () => <ShieldCheck />;
const CheckCircle2Icon = () => <Check />;

export default MyAccount;
