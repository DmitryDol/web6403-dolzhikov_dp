import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate, Link } from "react-router-dom";
import { authAPI } from "../api/api";
import "../styles.css";

const LoginPage = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      await authAPI.login(formData);
      navigate("/index");
    } catch (err) {
      setError("Неверный логин или пароль");
      console.error(err);
    }
  };

  return (
    <div>
      <Header />
      <main className="main-content">
        <div className="login-container">
          <div className="login-card">
            <h2 className="login-card__title">Вход</h2>
            <p className="login-card__subtitle">Войдите в свой аккаунт</p>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleLogin} className="login-form">
              <div className="form-group">
                <label htmlFor="username" className="form-label">
                  Логин
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  className="form-control"
                  placeholder="Введите ваш логин"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  Пароль
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="form-control"
                  placeholder="Введите ваш пароль"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary w-100 mt-3">
                Войти
              </button>

              <div className="form__footer mt-3">
                <span>Нет аккаунта? </span>
                <Link to="/register" className="form__link">
                  Зарегистрироваться
                </Link>
              </div>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default LoginPage;
