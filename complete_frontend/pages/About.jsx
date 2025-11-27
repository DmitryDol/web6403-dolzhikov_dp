import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles.css";
const AboutPage = () => {
  return (
    <div>
      <Header />
      <main className="main-content about-page">
        <div className="container">
          <section className="about-hero">
            <h2>О проекте Roadmap.track</h2>
            <p className="lead">
              Платформа для создания, отслеживания и обмена карьерными
              роадмапами в IT-индустрии
            </p>
          </section>

          <section className="about-content">
            <div className="about-section">
              <h3>Миссия проекта</h3>
              <p>
                Roadmap.track создан для того, чтобы помочь разработчикам
                структурировать свой путь обучения и профессионального роста. Мы
                предоставляем инструменты для планирования карьеры, отслеживания
                прогресса и обмена опытом с сообществом.
              </p>
            </div>

            <div className="about-section">
              <h3>Возможности платформы</h3>
              <ul className="features-list">
                <li>
                  Доступ к проверенным роадмапам по различным специальностям
                </li>
                <li>Создание собственных роадмапов с детальной структурой</li>
                <li>
                  Отслеживание прогресса выполнения карточек и целых роадмапов
                </li>
                <li>
                  Сохранение и адаптация публичных роадмапов под свои нужды
                </li>
                <li>Обмен роадмапами с другими пользователями</li>
              </ul>
            </div>

            <div className="about-section">
              <h3>Технический стек уже готовой части</h3>
              <table className="tech-table">
                <thead>
                  <tr>
                    <th style={{ textAlign: "left" }}>Компонент</th>
                    <th style={{ textAlign: "left" }}>Технология</th>
                    <th style={{ textAlign: "left" }}>Описание</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ textAlign: "left" }}>Frontend</td>
                    <td style={{ textAlign: "left" }}>HTML, CSS, React</td>
                    <td style={{ textAlign: "left" }}>
                      Пользовательский интерфейс
                    </td>
                  </tr>
                  <tr>
                    <td style={{ textAlign: "left" }}>Backend</td>
                    <td style={{ textAlign: "left" }}>Python FastAPI</td>
                    <td style={{ textAlign: "left" }}>
                      REST API и бизнес-логика
                    </td>
                  </tr>
                  <tr>
                    <td style={{ textAlign: "left" }}>База данных</td>
                    <td style={{ textAlign: "left" }}>PostgreSQL</td>
                    <td style={{ textAlign: "left" }}>Хранение данных</td>
                  </tr>
                  <tr>
                    <td style={{ textAlign: "left" }}>Хранилище файлов</td>
                    <td style={{ textAlign: "left" }}>MinIO (Java)</td>
                    <td style={{ textAlign: "left" }}>
                      Изображения и медиафайлы
                    </td>
                  </tr>
                  <tr>
                    <td style={{ textAlign: "left" }}>Кэширование</td>
                    <td style={{ textAlign: "left" }}>Redis</td>
                    <td style={{ textAlign: "left" }}>Сессии и токены</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="about-section">
              <h3>Технический стек планируемых улучшений</h3>
              <table className="tech-table">
                <thead>
                  <tr>
                    <th style={{ textAlign: "left" }}>Компонент</th>
                    <th style={{ textAlign: "left" }}>Технология</th>
                    <th style={{ textAlign: "left" }}>Описание</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ textAlign: "left" }}>Frontend</td>
                    <td style={{ textAlign: "left" }}>HTML, CSS, React</td>
                    <td style={{ textAlign: "left" }}>
                      Полная переработка пользовательского интерфейса
                    </td>
                  </tr>
                  <tr>
                    <td style={{ textAlign: "left" }}>Backend</td>
                    <td style={{ textAlign: "left" }}>Python FastAPI</td>
                    <td style={{ textAlign: "left" }}>
                      Добавление нового функционала. Такого как: интеграция
                      OAuth и многое, многое другое)
                    </td>
                  </tr>
                  <tr>
                    <td style={{ textAlign: "left" }}>AI интеграция</td>
                    <td style={{ textAlign: "left" }}>Perplexity API</td>
                    <td style={{ textAlign: "left" }}>
                      Рекомендации и генерация контента
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="about-section">
              <h3>История разработки проекта</h3>
              <p>
                Backend проекта был разработан в рамках лабораторных работ по
                дисциплине "Технологии сетевого программирования"{" "}
                <a href="https://github.com/DmitryDol/tcp_labs">
                  GitHub репозиторий
                </a>
                . Frontend проекта перерабатывается в рамках лабораторных работ
                по дисциплине "Web-программирование".
              </p>
            </div>

            <div className="about-section">
              <h3>Связаться с нами</h3>
              <p>
                Если у вас есть вопросы, предложения или вы хотите внести вклад
                в развитие проекта, свяжитесь с нами через{" "}
                <a href="https://github.com/DmitryDol/web6403-dolzhikov_dp">
                  GitHub репозиторий
                </a>{" "}
                или напишите на{" "}
                <a href="mailto:dmdolzhikov@gmail.com">dmdolzhikov@gmail.com</a>
              </p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
