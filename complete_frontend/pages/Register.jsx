import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate, Link } from "react-router-dom";
import { authAPI } from "../api/api";
import "../styles.css";

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  // Класс для хранения и вывода данных регистрации (Требование ООП)
  class RegistrationData {
    constructor(name, username, password, agreement) {
      this.name = name;
      this.username = username;
      this.password = password;
      this.agreement = agreement;
    }

    logDetails() {
      console.log("=== Новые данные регистрации ===");
      console.log(`Имя: ${this.name}`);
      console.log(`Логин: ${this.username}`);
      console.log(`Согласие: ${this.agreement ? "Да" : "Нет"}`);
      console.log("================================");
    }
  }

  const handleRegister = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Пароли не совпадают");
      return;
    }

    // Создание объекта и вызов метода (Требование ООП)
    const regData = new RegistrationData(
      formData.name,
      formData.username,
      formData.password,
      true // agreement is required in form
    );
    regData.logDetails();

    try {
      await authAPI.create(formData.name, formData.username, formData.password);
      // Auto login or redirect to login?
      // Let's redirect to login for now
      navigate("/login");
    } catch (err) {
      setError("Ошибка регистрации. Возможно, логин уже занят.");
      console.error(err);
    }
  };

  return (
    <div>
      <Header />
      <main className="main-content">
        <div className="login-container">
          <div className="login-card">
            <h2 className="login-card__title">Регистрация</h2>
            <p className="login-card__subtitle">
              Создайте аккаунт, чтобы начать
            </p>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleRegister} className="login-form">
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Имя
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-control"
                  placeholder="Введите ваше имя"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="username" className="form-label">
                  Логин
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  className="form-control"
                  placeholder="Придумайте логин"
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
                  placeholder="Придумайте пароль"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword" className="form-label">
                  Подтвердите пароль
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  className="form-control"
                  placeholder="Повторите пароль"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-check">
                <input
                  type="checkbox"
                  id="agreement"
                  name="agreement"
                  className="form-check-input"
                  required
                />
                <label htmlFor="agreement" className="form-check-label">
                  Я согласен с обработкой персональных данных
                </label>
              </div>

              <button type="submit" className="btn btn-primary w-100 mt-3">
                Зарегистрироваться
              </button>

              <div className="form__footer mt-3">
                <span>Уже есть аккаунт? </span>
                <Link to="/login" className="form__link">
                  Войти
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

export default RegisterPage;
