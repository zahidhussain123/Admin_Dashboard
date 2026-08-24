import "./navbar.scss";

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="logo">
        <img src="/logo.svg" alt="Zahid Hussain" />
        <span>Zahid Hussain</span>
      </div>
      <div className="icons">
        <img src="/search.svg" alt="Search" />
        <img src="/app.svg" alt="Applications" />
        <img src="/expand.svg" alt="Expand" />
        <div className="notification">
          <img src="/notifications.svg" alt="Notifications" />
          <span>1</span>
        </div>
        <div className="user">
          <img
            src="https://images.pexels.com/photos/1615776/pexels-photo-1615776.jpeg?auto=compress&cs=tinysrgb&w=400"
            alt="User profile"
          />
          <span>Zaid</span>
        </div>
        <img src="/settings.svg" className="icon" alt="Settings" />
      </div>
    </div>
  );
};

export default Navbar;
