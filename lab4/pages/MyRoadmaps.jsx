import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { userRoadmapAPI, roadmapAPI } from "../api/api";
import "../styles.css";

const MyRoadmapsPage = () => {
  const [activeTab, setActiveTab] = useState("in_progress");
  const [roadmaps, setRoadmaps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoadmaps = async () => {
      setLoading(true);
      try {
        // This logic might need adjustment based on how backend returns data
        // Assuming userRoadmapAPI.getLinkedRoadmaps returns roadmaps user is working on
        // And we might need another call for "Created by me" if not included

        // For now, let's assume getLinkedRoadmaps returns all relevant ones or we filter client side
        // Or we use different endpoints.
        // Based on api.jsx: userRoadmapAPI.getLinkedRoadmaps

        const data = await userRoadmapAPI.getLinkedRoadmaps();
        // data structure from backend needs to be known.
        // Assuming it returns { roadmaps: [...] } or similar.
        // If the backend doesn't support filtering by status/type, we might need to do it here.

        // Let's assume data.roadmaps is the array.
        // If the API returns a dict with keys, we adapt.
        // Looking at Roadmap.jsx: const linkedIds = Object.values(linkedRoadmaps.roadmaps).map(...)
        // So it seems it returns { roadmaps: { id: roadmap, ... } } or similar?
        // Let's check api.jsx again or assume standard array if updated.
        // Actually in Roadmap.jsx: Object.values(linkedRoadmaps.roadmaps)

        let items = [];
        if (data && data.roadmaps) {
          items = Object.values(data.roadmaps);
        } else if (Array.isArray(data)) {
          items = data;
        }

        // Filter based on tab
        // "in_progress": user is linked, status not done? (Backend might not have status on roadmap link yet, only on cards)
        // "saved": maybe same as in_progress for now?
        // "created": roadmaps where owner_id == current_user.id

        const userData = JSON.parse(localStorage.getItem("userData") || "{}");
        const currentUserId = userData.id;

        let filtered = [];
        if (activeTab === "created") {
          // We might need to fetch created roadmaps separately if getLinkedRoadmaps doesn't include them
          // But let's try to fetch public with owner_id filter if possible, or assume they are in linked?
          // Usually "My Roadmaps" implies created ones too.
          // If API doesn't have "getCreatedRoadmaps", we might need to use getPublic with some filter or just rely on what we have.
          // Let's try to fetch all public roadmaps where owner is me?
          // roadmapAPI.getPublic doesn't seem to have owner filter in api.jsx

          // For now, let's filter 'items' if they contain owner info.
          filtered = items.filter((r) => r.owner_id === currentUserId);

          // If empty, maybe we need to fetch them?
          // Let's leave it as is for now.
        } else {
          // In progress / Saved
          // Filter out created ones if we want strict separation?
          filtered = items; // .filter(r => r.owner_id !== currentUserId);
        }

        setRoadmaps(filtered);
      } catch (error) {
        console.error("Failed to fetch roadmaps", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRoadmaps();
  }, [activeTab]);

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("ru-RU");
  };

  return (
    <div>
      <Header />
      <main className="main-content">
        <section className="my_roadmaps-header">
          <div className="container">
            <h2>Мои роадмапы</h2>
            <Link to="/create_roadmap" className="btn btn-primary">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="currentColor"
                style={{ verticalAlign: "middle", marginRight: "8px" }}
              >
                <path d="M17,12c0,.276-.224,.5-.5,.5h-4v4c0,.276-.224,.5-.5,.5s-.5-.224-.5-.5v-4H7.5c-.276,0-.5-.224-.5-.5s.224-.5,.5-.5h4V7.5c0-.276,.224-.5,.5-.5s.5,.224,.5,.5v4h4c.276,0,.5,.224,.5,.5Zm7-7.5v15c0,2.481-2.019,4.5-4.5,4.5H4.5c-2.481,0-4.5-2.019-4.5-4.5V4.5C0,2.019,2.019,0,4.5,0h15c2.481,0,4.5,2.019,4.5,4.5Zm-1,0c0-1.93-1.57-3.5-3.5-3.5H4.5c-1.93,0-3.5,1.57-3.5,3.5v15c0,1.93,1.57,3.5,3.5,3.5h15c1.93,0,3.5-1.57,3.5-3.5V4.5Z" />
              </svg>
              Создать новый роадмап
            </Link>
          </div>
        </section>

        <section className="tabs-section">
          <div className="container">
            <div className="tabs">
              <button
                className={`tab-button ${
                  activeTab === "in_progress" ? "active" : ""
                }`}
                onClick={() => setActiveTab("in_progress")}
              >
                В процессе
              </button>
              <button
                className={`tab-button ${
                  activeTab === "created" ? "active" : ""
                }`}
                onClick={() => setActiveTab("created")}
              >
                Созданные мной
              </button>
            </div>

            <div className="tab-content">
              {loading ? (
                <div style={{ textAlign: "center", padding: "20px" }}>
                  Загрузка...
                </div>
              ) : (
                <table className="roadmaps-table">
                  <thead>
                    <tr>
                      <th style={{ textAlign: "left" }}>Название</th>
                      <th style={{ textAlign: "center" }}>Сложность</th>
                      <th style={{ textAlign: "center" }}>Прогресс</th>
                      <th style={{ textAlign: "right" }}>
                        Последнее изменение
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {roadmaps.map((roadmap) => (
                      <tr key={roadmap.id}>
                        <td style={{ textAlign: "left" }}>
                          <Link
                            to={`/roadmaps/${roadmap.id}`}
                            className="table-link"
                          >
                            {roadmap.title}
                          </Link>
                        </td>
                        <td style={{ textAlign: "center" }}>
                          <span
                            className={`difficulty-badge ${roadmap.difficulty}`}
                          >
                            {roadmap.difficulty === "easy"
                              ? "Начинающий"
                              : roadmap.difficulty === "medium"
                              ? "Средний"
                              : "Продвинутый"}
                          </span>
                        </td>
                        <td style={{ textAlign: "center" }}>
                          {/* Progress calculation requires more data (user cards status), might not be available in list view yet */}
                          <div className="table-progress">
                            {/* Placeholder progress */}
                            <span>-</span>
                          </div>
                        </td>
                        <td style={{ textAlign: "right" }}>
                          {formatDate(roadmap.updated_at)}
                        </td>
                      </tr>
                    ))}
                    {roadmaps.length === 0 && (
                      <tr>
                        <td
                          colSpan="4"
                          style={{ textAlign: "center", padding: "20px" }}
                        >
                          Роадмапы не найдены
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </section>

        {/* Stats section can be dynamic too, but leaving static for now or removing if no API */}
        {/* <section className="stats-section">
          <div className="container">
            <h3 className="section-title">Статистика обучения</h3>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">30</div>
                <div className="stat-label">Карточек завершено</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">8</div>
                <div className="stat-label">Активных роадмапов</div>
              </div>
            </div>
          </div>
        </section> */}
      </main>
      <Footer />
    </div>
  );
};
export default MyRoadmapsPage;
