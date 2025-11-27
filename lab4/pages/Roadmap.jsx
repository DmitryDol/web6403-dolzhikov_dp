import Header from "../components/Header";
import Footer from "../components/Footer";
import { useParams, useNavigate } from "react-router-dom";
import {
  minioAPI,
  roadmapAPI,
  userRoadmapAPI,
  userCardAPI,
  cardAPI,
} from "../api/api";
import "../styles.css";
import { useState, useEffect } from "react";
import { copyToClipboard } from "../components/CopyUrlButton";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import { useClickAway } from "../components/useClickAway";
import { BsCircle, BsCircleFill, BsCircleHalf } from "react-icons/bs";
// Компонент для dropdown выбора статуса
const StatusDropdown = ({ card, onStatusChange, isBookmarked }) => {
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useClickAway(() => {
    setIsOpen(false);
  });

  const statuses = [
    {
      value: "to_do",
      label: "К выполнению",
      icon: <BsCircle size={24} />,
      color: "#9ca3af",
    },
    {
      value: "in_progress",
      label: "В процессе",
      icon: <BsCircleHalf size={24} />,
      color: "#3b82f6",
    },
    {
      value: "done",
      label: "Готово",
      icon: <BsCircleFill size={24} />,
      color: "#10b981",
    },
  ];

  const currentStatus =
    statuses.find((s) => s.value === card.status) || statuses[0];

  const handleStatusClick = (newStatus) => {
    onStatusChange(card.id, newStatus);
    setIsOpen(false);
  };

  // Если пользователь не подписан, показываем просто иконку
  if (!isBookmarked) {
    return (
      <div className="status-circle" style={{ color: currentStatus.color }}>
        {currentStatus.icon}
      </div>
    );
  }

  // Если подписан, показываем интерактивный dropdown
  return (
    <div className="status-dropdown-container" ref={dropdownRef}>
      <div
        className="status-circle clickable"
        style={{ color: currentStatus.color, cursor: "pointer" }}
        onClick={() => setIsOpen(!isOpen)}
        title="Изменить статус"
      >
        {currentStatus.icon}
      </div>

      {isOpen && (
        <div className="status-dropdown-menu">
          {statuses.map((status) => (
            <div
              key={status.value}
              className={`status-option ${
                card.status === status.value ? "active" : ""
              }`}
              onClick={() => handleStatusClick(status.value)}
            >
              <span className="status-icon" style={{ color: status.color }}>
                {status.icon}
              </span>
              <span className="status-label">{status.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const RoadmapPage = () => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const { id } = useParams();
  const [background, setBackground] = useState();
  const [roadmapinfo, setRoadmapinfo] = useState(null);
  const [isMade, setIsMade] = useState(false);
  const [mayRedact, setMayRedact] = useState(false);
  const [cards, setCards] = useState([]);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editFormData, setEditFormData] = useState({});
  const [showCardModal, setShowCardModal] = useState(false);
  const [currentCard, setCurrentCard] = useState(null); // { id, title, description } or null for new
  const [cardFormData, setCardFormData] = useState({
    title: "",
    description: "",
    order_position: 0,
  });
  const navigate = useNavigate();

  useEffect(() => {
    const getBackground = async () => {
      try {
        let filename = await userRoadmapAPI.getBackgroundFilename(id);
        if (filename === undefined) {
          filename = import.meta.env.VITE_DEFAULT_BACKGROUND;
        }
        const imageurl = minioAPI.getImageUrl(filename, "backgrounds");
        setBackground(imageurl);
      } catch (err) {
        console.error("Error loading background:", err);
      }
    };

    const getRoadmapInfo = async () => {
      try {
        const roadmap = await roadmapAPI.getRoadmapById(id);
        setRoadmapinfo(roadmap);
        setCards(roadmap.cards || []);

        const userDataStr = localStorage.getItem("userData");
        if (userDataStr) {
          const userData = JSON.parse(userDataStr);
          setIsMade(roadmap.owner_id === userData.id);
          setMayRedact(
            roadmap.edit_permission === "can edit" ||
              roadmap.owner_id === userData.id
          );
          setEditFormData({
            title: roadmap.title,
            description: roadmap.description,
            difficulty: roadmap.difficulty,
            visibility: roadmap.visibility,
            editPermission: roadmap.edit_permission,
          });
        }
      } catch (err) {
        console.error("Error loading roadmap:", err);
      }
    };

    getBackground();
    getRoadmapInfo();
  }, [id]);

  useEffect(() => {
    const checkLinked = async () => {
      try {
        if (!roadmapinfo) return;

        let linkedRoadmaps = await userRoadmapAPI.getLinkedRoadmaps();
        const linkedIds = Object.values(linkedRoadmaps.roadmaps).map(
          (item) => item.id
        );
        setIsBookmarked(linkedIds.includes(roadmapinfo?.id));
      } catch (err) {
        console.error("Error checking bookmark:", err);
      }
    };
    checkLinked();
  }, [id, roadmapinfo]);

  const handleBookmark = async () => {
    if (!isBookmarked) {
      await userRoadmapAPI.linkUserToRoadmap(roadmapinfo.id);
      setIsBookmarked(true);
    } else {
      await userRoadmapAPI.unlinkUserFromRoadmap(roadmapinfo.id);
      setIsBookmarked(false);
    }
  };

  // Обработчик изменения статуса
  const handleStatusChange = async (cardId, newStatus) => {
    try {
      // Отправляем запрос на сервер (замените на свой API endpoint)
      await userCardAPI.editCardStatus(cardId, newStatus);

      // Обновляем локальное состояние
      setCards((prevCards) =>
        prevCards.map((card) =>
          card.id === cardId ? { ...card, status: newStatus } : card
        )
      );
    } catch (err) {
      console.error("Error updating card status:", err);
    }
  };

  // Вычисление прогресса
  const calculateProgress = () => {
    if (cards.length === 0) return { percentage: 0, completed: 0, total: 0 };
    const completed = cards.filter(
      (card) => card.status === "completed"
    ).length;
    const percentage = Math.round((completed / cards.length) * 100);
    return { percentage, completed, total: cards.length };
  };

  const progress = calculateProgress();

  // Форматирование даты
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  // Перевод уровня сложности
  const getDifficultyLabel = (difficulty) => {
    const labels = {
      easy: "Начинающий",
      medium: "Средний",
      hard: "Продвинутый",
    };
    return labels[difficulty] || "Не указан";
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveRoadmap = async () => {
    try {
      await roadmapAPI.editRoadmap(
        roadmapinfo.id,
        editFormData.title,
        editFormData.description,
        editFormData.difficulty,
        editFormData.editPermission,
        editFormData.visibility
      );
      setRoadmapinfo((prev) => ({ ...prev, ...editFormData }));
      setIsEditMode(false);
    } catch (err) {
      console.error("Failed to save roadmap:", err);
      alert("Failed to save changes.");
    }
  };

  const handleDeleteRoadmap = async () => {
    if (window.confirm("Are you sure you want to delete this roadmap?")) {
      try {
        await roadmapAPI.deleteRoadmap(roadmapinfo.id);
        navigate("/my_roadmaps");
      } catch (err) {
        console.error("Failed to delete roadmap:", err);
        alert("Failed to delete roadmap.");
      }
    }
  };

  const handleAddCardClick = () => {
    setCurrentCard(null);
    setCardFormData({
      title: "",
      description: "",
      order_position: cards.length + 1,
    });
    setShowCardModal(true);
  };

  const handleEditCardClick = (card) => {
    setCurrentCard(card);
    setCardFormData({
      title: card.title,
      description: card.description || "",
      order_position: card.order_position || cards.length,
    });
    setShowCardModal(true);
  };

  const handleCardModalSubmit = async (e) => {
    e.preventDefault();
    if (!cardFormData.title) return;

    try {
      if (currentCard) {
        // Edit existing
        await cardAPI.editCard(
          currentCard.id,
          cardFormData.title,
          cardFormData.description,
          parseInt(cardFormData.order_position)
        );
        setCards((prev) =>
          prev
            .map((c) =>
              c.id === currentCard.id
                ? {
                    ...c,
                    title: cardFormData.title,
                    description: cardFormData.description,
                    order_position: parseInt(cardFormData.order_position),
                  }
                : c
            )
            .sort((a, b) => a.order_position - b.order_position)
        );
      } else {
        // Add new
        const newCard = await cardAPI.addCard(
          roadmapinfo.id,
          cardFormData.title,
          cardFormData.description,
          parseInt(cardFormData.order_position)
        );
        // Fix: Backend returns { card_id: ... }, we need { id: ... }
        const cardWithId = {
          ...newCard,
          id: newCard.card_id, // Map card_id to id
          title: cardFormData.title,
          description: cardFormData.description,
          order_position: parseInt(cardFormData.order_position),
        };
        setCards((prev) =>
          [...prev, cardWithId].sort(
            (a, b) => a.order_position - b.order_position
          )
        );
      }
      setShowCardModal(false);
    } catch (err) {
      console.error("Failed to save card:", err);
    }
  };

  const handleDeleteCard = async (cardId) => {
    if (window.confirm("Delete this card?")) {
      try {
        await cardAPI.deleteCard(cardId);
        setCards((prev) => prev.filter((c) => c.id !== cardId));
      } catch (err) {
        console.error("Failed to delete card:", err);
      }
    }
  };

  if (!roadmapinfo) {
    return <div>Загрузка...</div>;
  }

  return (
    <div>
      <Header />
      <main className="main-content roadmap-page">
        <div className="container">
          <div className="roadmap-header">
            <div className="breadcrumbs">
              <a href="/index">Главная</a> /{" "}
              <a href="/index">Публичные роадмапы</a> / {roadmapinfo.title}
            </div>

            <div className="roadmap-info">
              {isEditMode ? (
                <div className="edit-form">
                  <input
                    type="text"
                    name="title"
                    value={editFormData.title}
                    onChange={handleEditChange}
                    className="form-control mb-2"
                  />
                  <div className="mb-2">
                    <select
                      name="difficulty"
                      value={editFormData.difficulty}
                      onChange={handleEditChange}
                      className="form-select me-2 d-inline-block w-auto"
                    >
                      <option value="easy">Начинающий</option>
                      <option value="medium">Средний</option>
                      <option value="hard">Продвинутый</option>
                    </select>
                    {isMade && (
                      <>
                        <select
                          name="visibility"
                          value={editFormData.visibility}
                          onChange={handleEditChange}
                          className="form-select me-2 d-inline-block w-auto"
                        >
                          <option value="public">Публичный</option>
                          <option value="private">Приватный</option>
                          <option value="link_only">По ссылке</option>
                        </select>
                        <select
                          name="editPermission"
                          value={editFormData.editPermission}
                          onChange={handleEditChange}
                          className="form-select d-inline-block w-auto"
                        >
                          <option value="view_only">Только просмотр</option>
                          <option value="can_edit">Можно редактировать</option>
                        </select>
                      </>
                    )}
                  </div>
                  <textarea
                    name="description"
                    value={editFormData.description}
                    onChange={handleEditChange}
                    className="form-control mb-2"
                    rows="3"
                  />
                  <div className="action-buttons">
                    <button
                      className="btn btn-success"
                      onClick={handleSaveRoadmap}
                    >
                      Сохранить
                    </button>
                    <button
                      className="btn btn-secondary"
                      onClick={() => setIsEditMode(false)}
                    >
                      Отмена
                    </button>
                    {isMade && (
                      <button
                        className="btn btn-danger ms-2"
                        onClick={handleDeleteRoadmap}
                      >
                        Удалить роадмап
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <h2>{roadmapinfo.title}</h2>
                  <p className="roadmap-meta">
                    <span
                      className={`difficulty-badge ${roadmapinfo.difficulty}`}
                    >
                      {getDifficultyLabel(roadmapinfo.difficulty)}
                    </span>
                    <span>
                      Автор: <strong>Владелец #{roadmapinfo.owner_id}</strong>
                    </span>
                    <span>Обновлено: {formatDate(roadmapinfo.updated_at)}</span>
                  </p>
                  <p className="roadmap-description">
                    {roadmapinfo.description}
                  </p>
                  <div className="action-buttons">
                    {mayRedact && (
                      <button
                        className="btn btn-secondary me-2"
                        onClick={() => setIsEditMode(true)}
                      >
                        Редактировать
                      </button>
                    )}
                    <a className="btn btn-primary" onClick={handleBookmark}>
                      {isBookmarked ? (
                        <>
                          <BsBookmarkFill style={{ marginRight: "8px" }} />
                          Сохранено
                        </>
                      ) : (
                        <>
                          <BsBookmark style={{ marginRight: "8px" }} />
                          Сохранить себе
                        </>
                      )}
                    </a>
                    <a
                      href="#"
                      className="btn btn-secondary"
                      onClick={copyToClipboard}
                    >
                      Поделиться
                    </a>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="roadmap-content">
            <aside className="roadmap-sidebar">
              <h3>Прогресс</h3>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${progress.percentage}%` }}
                ></div>
              </div>
              <p className="progress-text">
                {progress.completed} из {progress.total} карточек завершено
              </p>

              <h3>Содержание</h3>
              <ul className="roadmap-toc">
                {cards.map((card) => (
                  <li key={card.id}>
                    <a href={`#card-${card.id}`}>{card.title}</a>
                  </li>
                ))}
              </ul>
            </aside>

            <div className="roadmap-main">
              {isEditMode && (
                <div className="mb-3">
                  <button
                    className="btn btn-outline-primary w-100"
                    onClick={handleAddCardClick}
                  >
                    + Добавить карточку
                  </button>
                </div>
              )}
              {cards.length === 0 ? (
                <p>Карточек пока нет</p>
              ) : (
                cards.map((card) => (
                  <div
                    key={card.id}
                    id={`card-${card.id}`}
                    className="card-item position-relative"
                  >
                    <div className="d-flex justify-content-between align-items-start">
                      <div className="d-flex align-items-center">
                        <StatusDropdown
                          card={card}
                          onStatusChange={handleStatusChange}
                          isBookmarked={isBookmarked}
                        />
                        <div className="card-content ms-3">
                          <h4>{card.title}</h4>
                          <p>{card.description}</p>
                          {card.links && card.links.length > 0 && (
                            <div className="card-links">
                              {card.links.map((link) => (
                                <a
                                  key={link.id}
                                  href={link.link_content}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {link.link_title}
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      {isEditMode && (
                        <div
                          className="card-actions"
                          style={{
                            position: "absolute",
                            top: "10px",
                            right: "10px",
                          }}
                        >
                          <button
                            className="btn btn-sm btn-outline-secondary me-1"
                            onClick={() => handleEditCardClick(card)}
                          >
                            ✏️
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDeleteCard(card.id)}
                          >
                            🗑️
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {/* Card Modal */}
      {showCardModal && (
        <div
          className="modal-overlay"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            className="modal-content"
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "8px",
              width: "100%",
              maxWidth: "500px",
            }}
          >
            <h3>
              {currentCard ? "Редактировать карточку" : "Добавить карточку"}
            </h3>
            <form onSubmit={handleCardModalSubmit}>
              <div className="mb-3">
                <label className="form-label">Название</label>
                <input
                  type="text"
                  className="form-control"
                  value={cardFormData.title}
                  onChange={(e) =>
                    setCardFormData({ ...cardFormData, title: e.target.value })
                  }
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Описание</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={cardFormData.description}
                  onChange={(e) =>
                    setCardFormData({
                      ...cardFormData,
                      description: e.target.value,
                    })
                  }
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Позиция (порядок)</label>
                <input
                  type="number"
                  className="form-control"
                  value={cardFormData.order_position}
                  onChange={(e) =>
                    setCardFormData({
                      ...cardFormData,
                      order_position: e.target.value,
                    })
                  }
                  required
                />
              </div>
              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowCardModal(false)}
                >
                  Отмена
                </button>
                <button type="submit" className="btn btn-primary">
                  Сохранить
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoadmapPage;
