import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { roadmapAPI } from "../api/api";
import "../styles.css";

const CreateRoadmapPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    difficulty: "easy",
    visibility: "public",
    editPermission: "view_only",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const userData = JSON.parse(localStorage.getItem("userData"));
      if (!userData || !userData.id) {
        setError("User not logged in");
        return;
      }

      await roadmapAPI.addRoadmap(
        userData.id,
        formData.title,
        formData.description,
        formData.difficulty,
        formData.editPermission,
        formData.visibility
      );

      navigate("/my_roadmaps");
    } catch (err) {
      console.error("Failed to create roadmap", err);
      setError("Failed to create roadmap. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <Header />
      <main className="main-content">
        <div className="container">
          <div
            className="auth-form-container"
            style={{ maxWidth: "600px", margin: "40px auto" }}
          >
            <h2 className="text-center mb-4">Создать новый роадмап</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group mb-3">
                <label htmlFor="title" className="form-label">
                  Название
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  placeholder="Введите название роадмапа"
                />
              </div>

              <div className="form-group mb-3">
                <label htmlFor="description" className="form-label">
                  Описание
                </label>
                <textarea
                  className="form-control"
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Опишите, чему научится пользователь"
                />
              </div>

              <div className="row mb-3">
                <div className="col-md-4">
                  <label htmlFor="difficulty" className="form-label">
                    Сложность
                  </label>
                  <select
                    className="form-select"
                    id="difficulty"
                    name="difficulty"
                    value={formData.difficulty}
                    onChange={handleChange}
                  >
                    <option value="easy">Начинающий</option>
                    <option value="medium">Средний</option>
                    <option value="hard">Продвинутый</option>
                  </select>
                </div>

                <div className="col-md-4">
                  <label htmlFor="visibility" className="form-label">
                    Видимость
                  </label>
                  <select
                    className="form-select"
                    id="visibility"
                    name="visibility"
                    value={formData.visibility}
                    onChange={handleChange}
                  >
                    <option value="public">Публичный</option>
                    <option value="private">Приватный</option>
                    <option value="link_only">По ссылке</option>
                  </select>
                </div>

                <div className="col-md-4">
                  <label htmlFor="editPermission" className="form-label">
                    Права редактирования
                  </label>
                  <select
                    className="form-select"
                    id="editPermission"
                    name="editPermission"
                    value={formData.editPermission}
                    onChange={handleChange}
                  >
                    <option value="view_only">Только просмотр</option>
                    <option value="can_edit">Можно редактировать</option>
                  </select>
                </div>
              </div>

              <div className="d-grid gap-2">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? "Создание..." : "Создать роадмап"}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate("/my_roadmaps")}
                  disabled={loading}
                >
                  Отмена
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CreateRoadmapPage;
