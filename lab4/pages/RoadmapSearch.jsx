import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { roadmapAPI } from "../api/api";
import "../styles.css";

const RoadmapSearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [roadmaps, setRoadmaps] = useState([]);
  const [loading, setLoading] = useState(true);

  const initialSearch = searchParams.get("search") || "";
  const initialDifficulty = searchParams.get("difficulty") || "";

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [difficultyFilter, setDifficultyFilter] = useState(initialDifficulty);

  const fetchRoadmaps = async () => {
    setLoading(true);
    try {
      const params = {};
      if (searchQuery) params.search = searchQuery;
      if (difficultyFilter) params.difficulty = difficultyFilter;

      const data = await roadmapAPI.getPublic(params);
      if (data && data.roadmaps) {
        setRoadmaps(data.roadmaps);
      } else {
        setRoadmaps([]);
      }
    } catch (error) {
      console.error("Failed to fetch roadmaps", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoadmaps();
  }, []); // Initial load

  const handleSearch = () => {
    let search = searchQuery;
    let difficulty = difficultyFilter;

    const lowerSearch = search.toLowerCase().trim();
    if (["easy", "medium", "hard"].includes(lowerSearch)) {
      difficulty = lowerSearch;
      search = "";
      setSearchQuery("");
      setDifficultyFilter(difficulty);
    }

    setSearchParams({ search: search, difficulty: difficulty });

    setLoading(true);
    const params = {};
    if (search) params.search = search;
    if (difficulty) params.difficulty = difficulty;

    roadmapAPI
      .getPublic(params)
      .then((data) => {
        if (data && data.roadmaps) {
          setRoadmaps(data.roadmaps);
        } else {
          setRoadmaps([]);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch roadmaps", error);
        setLoading(false);
      });
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div>
      <Header />
      <main className="main-content">
        <section className="hero" style={{ padding: "40px 0" }}>
          <div className="container">
            <h2 className="hero-title">Поиск роадмапов</h2>

            <div className="search-bar">
              <input
                type="text"
                placeholder="Поиск..."
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <select
                className="filter-select"
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
              >
                <option value="">Все уровни</option>
                <option value="easy">Начинающий</option>
                <option value="medium">Средний</option>
                <option value="hard">Продвинутый</option>
              </select>
              <button
                className="btn btn-primary"
                onClick={handleSearch}
                style={{ marginLeft: "10px" }}
              >
                Найти
              </button>
            </div>
          </div>
        </section>

        <section className="roadmaps-grid">
          <div className="container">
            {loading ? (
              <div style={{ textAlign: "center" }}>Загрузка...</div>
            ) : (
              <>
                <div className="grid">
                  {roadmaps.map((roadmap) => (
                    <div className="roadmap-card" key={roadmap.id}>
                      <div className="card-header">
                        <span
                          className={`difficulty-badge ${roadmap.difficulty}`}
                        >
                          {roadmap.difficulty === "easy"
                            ? "Начинающий"
                            : roadmap.difficulty === "medium"
                            ? "Средний"
                            : "Продвинутый"}
                        </span>
                      </div>
                      <h4 className="card-title">{roadmap.title}</h4>
                      <p className="card-description">
                        {roadmap.description
                          ? roadmap.description.length > 100
                            ? roadmap.description.substring(0, 100) + "..."
                            : roadmap.description
                          : "Нет описания"}
                      </p>
                      <div className="card-stats">
                        <div className="stat">
                          <img
                            src="assets/cards_v2.svg"
                            alt="Cards"
                            className="stat-icon"
                          />
                          <span>{roadmap.cards_count || 0} карточек</span>
                        </div>
                      </div>
                      <Link
                        to={`/roadmaps/${roadmap.id}`}
                        className="card-link"
                      >
                        Начать изучение →
                      </Link>
                    </div>
                  ))}
                </div>
                {roadmaps.length === 0 && (
                  <div style={{ textAlign: "center", marginTop: "20px" }}>
                    По вашему запросу ничего не найдено
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default RoadmapSearchPage;
