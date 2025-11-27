import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { userAPI, minioAPI, authAPI } from "../api/api";
import "../styles.css";

const EditProfilePage = () => {
  const [formData, setFormData] = useState({
    name: "",
    password: "",
    confirmPassword: "",
  });
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("assets/stock_avatar.png");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        // Fetch current user info
        // Assuming we have it in localStorage or can fetch it
        // userAPI.getUserInfo() updates localStorage
        await userAPI.getUserInfo();
        const userData = JSON.parse(localStorage.getItem("userData") || "{}");

        setFormData((prev) => ({
          ...prev,
          name: userData.username || "", // Assuming 'username' in userData is the display name, or 'name' if available. api.jsx says 'username'
        }));

        let filename = localStorage.getItem("avatar");
        if (filename && filename !== "undefined") {
          const imageUrl = minioAPI.getImageUrl(filename, "avatars");
          setAvatarPreview(imageUrl);
        }
      } catch (err) {
        console.error("Failed to fetch user data", err);
      }
    };
    fetchUserData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
    setMessage("");
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (formData.password && formData.password !== formData.confirmPassword) {
      setError("Пароли не совпадают");
      return;
    }

    try {
      if (formData.name || formData.password) {
        await userAPI.editUserInfo(
          formData.name || undefined,
          formData.password || undefined
        );
      }

      if (avatar) {
        await userAPI.changeUserAvatar(avatar);
      }

      setMessage("Профиль успешно обновлен");
      // Refresh user info
      await userAPI.getUserInfo();
    } catch (err) {
      setError("Ошибка при обновлении профиля");
      console.error(err);
    }
  };

  return (
    <div>
      <Header />
      <main className="main-content">
        <div className="container">
          <div
            className="profile-edit-container"
            style={{ maxWidth: "600px", margin: "0 auto", padding: "40px 0" }}
          >
            <h2 className="section-title">Настройки профиля</h2>

            {message && (
              <div
                className="success-message"
                style={{ color: "green", marginBottom: "20px" }}
              >
                {message}
              </div>
            )}
            {error && (
              <div
                className="error-message"
                style={{ color: "red", marginBottom: "20px" }}
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="edit-profile-form">
              <div
                className="form-group"
                style={{ marginBottom: "20px", textAlign: "center" }}
              >
                <div
                  className="avatar-preview"
                  style={{ marginBottom: "10px" }}
                >
                  <img
                    src={avatarPreview}
                    alt="Avatar Preview"
                    style={{
                      width: "100px",
                      height: "100px",
                      borderRadius: "50%",
                      objectFit: "cover",
                    }}
                  />
                </div>
                <label
                  htmlFor="avatar"
                  className="btn btn-secondary"
                  style={{ cursor: "pointer" }}
                >
                  Изменить фото
                </label>
                <input
                  type="file"
                  id="avatar"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  style={{ display: "none" }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: "20px" }}>
                <label
                  htmlFor="name"
                  style={{ display: "block", marginBottom: "5px" }}
                >
                  Имя пользователя
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "5px",
                    border: "1px solid #ccc",
                  }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: "20px" }}>
                <label
                  htmlFor="password"
                  style={{ display: "block", marginBottom: "5px" }}
                >
                  Новый пароль (оставьте пустым, если не хотите менять)
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="form-control"
                  value={formData.password}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "5px",
                    border: "1px solid #ccc",
                  }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: "30px" }}>
                <label
                  htmlFor="confirmPassword"
                  style={{ display: "block", marginBottom: "5px" }}
                >
                  Подтвердите новый пароль
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  className="form-control"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "5px",
                    border: "1px solid #ccc",
                  }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: "100%" }}
              >
                Сохранить изменения
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default EditProfilePage;
