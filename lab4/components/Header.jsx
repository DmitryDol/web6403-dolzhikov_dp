import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { authAPI, minioAPI } from "../api/api";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles.css";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [avatar, setAvatar] = useState("assets/stock_avatar.png");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("accessToken");
      const userData = localStorage.getItem("userData");

      if (token && userData) {
        setIsLoggedIn(true);
        setUser(JSON.parse(userData));

        let filename = localStorage.getItem("avatar");
        if (!filename || filename === "undefined") {
          // Try to get from API if not in local storage or invalid
          try {
            const userInfo = await authAPI.getCurrentUser(); // Or userAPI.getUserInfo()
            // Assuming getCurrentUser or getUserInfo updates localStorage or returns data
            filename = localStorage.getItem("avatar");
          } catch (e) {
            console.error("Failed to fetch user info", e);
          }
        }

        if (filename && filename !== "undefined") {
          const imageUrl = minioAPI.getImageUrl(filename, "avatars");
          setAvatar(imageUrl);
        }
      } else {
        setIsLoggedIn(false);
        setUser(null);
      }
    };
    checkAuth();
  }, [location]); // Re-run on location change to update header state

  const handleLogout = async () => {
    await authAPI.logout();
    setIsLoggedIn(false);
    setUser(null);
    navigate("/login");
  };

  return (
    <div className="container">
      <nav className="navbar">
        <div className="logo">
          <h1>
            <Link
              to="/index"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              Roadmap<span className="accent">.track</span>
            </Link>
          </h1>
        </div>
        <ul className="nav-links">
          <li>
            <Link
              to="/index"
              className={location.pathname === "/index" ? "active" : ""}
            >
              Публичные роадмапы
            </Link>
          </li>
          <li>
            <Link
              to="/my_roadmaps"
              className={location.pathname === "/my_roadmaps" ? "active" : ""}
            >
              Мои роадмапы
            </Link>
          </li>
          <li>
            <Link
              to="/aboutpage"
              className={location.pathname === "/aboutpage" ? "active" : ""}
            >
              О проекте
            </Link>
          </li>
          <li>
            <Link
              to="/roadmapsearch"
              className={location.pathname === "/roadmapsearch" ? "active" : ""}
            >
              Поиск
            </Link>
          </li>
        </ul>
        <div className="auth-buttons">
          {isLoggedIn ? (
            <>
              <div
                className="user-menu"
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                <Link
                  to="/editprofile"
                  className="btn btn-secondary"
                  style={{ padding: "5px 10px", fontSize: "0.9rem" }}
                >
                  {user?.username || "Профиль"}
                </Link>
                <button
                  onClick={handleLogout}
                  className="btn btn-primary"
                  style={{ padding: "5px 10px", fontSize: "0.9rem" }}
                >
                  Выйти
                </button>
                <img
                  src={avatar}
                  alt="Avatar"
                  className="stat-avatar"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary">
                Войти
              </Link>
              <Link to="/register" className="btn btn-primary">
                Регистрация
              </Link>
            </>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Header;
