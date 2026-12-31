import type { Locale } from "@/lib/i18n/config";
import { destinations as urls } from "@/data/content/destinations";
import "@/styles/sections/resources.css";

import { ResourceArt } from "./ResourceArt";

const items = [
  {
    id: "portfolio",
    uk: ["Портфоліо", "Подивитися, які задачі я вирішував і які технології обирав для кожного проєкту."],
    en: ["Portfolio", "Explore the problems I worked on and the technologies I chose for each project."],
  },
  {
    id: "hub",
    uk: ["Хаб продуктів", "Підібрати програму для комп’ютера або відкрити вебінструмент у браузері."],
    en: ["Product hub", "Find a desktop app or open a web tool in your browser."],
  },
  {
    id: "dev",
    uk: ["DEV Полігон", "Вчитися програмувати на практиці й тренувати англійську для розробників."],
    en: ["DEV Polygon", "Practise programming and English for developers."],
  },
  {
    id: "research",
    uk: ["Scientia Polygon", "Обрати метод дослідження, розібрати приклад і скласти протокол для ШІ."],
    en: ["Scientia Polygon", "Choose a research method, study a case and draft a protocol for an AI assistant."],
  },
  {
    id: "books",
    uk: ["Авторська бібліотека", "Читати «Перехід» про звички й поведінку або підручник із програмування з ШІ."],
    en: ["My books", "Read about habits and behaviour in Ukrainian or programming with AI in Russian."],
  },
  {
    id: "tattoo",
    uk: ["Чорне і просвіт", "Дослідити, як форма тіла впливає на тату, і спробувати інтерактивні вправи з блекворку."],
    en: ["Chorne i Prosvit", "Explore how body shape affects tattoo design and try interactive blackwork exercises."],
  },
] as const;

export function Resources({ locale }: { locale: Locale }) {
  const uk = locale === "uk";
  return (
    <section className="section work-links" id="resources" aria-labelledby="work-title">
      <div className="container">
        <p className="eyebrow">{uk ? "Мої ресурси" : "My resources"}</p>
        <h2 id="work-title">{uk ? "Проєкти та навчання" : "Projects and learning"}</h2>
        <a className="academy-feature" href={urls.academy}>
          <div>
            <span className="academy-feature__label">{uk ? "Авторський курс" : "My course"} · MilTech</span>
            <h3>STRONGEST Academy</h3>
            <p>{uk
              ? "Розберіть одну задачу на C++, Python і TypeScript. Порівняйте рішення й переходьте до практики з комп’ютерного зору та робототехніки."
              : "Solve the same problem in C++, Python and TypeScript. Compare the solutions, then explore computer vision and robotics."}</p>
            <strong>{uk ? "Перейти до академії" : "Visit the academy"} →</strong>
            <small>{uk ? "Вхід за обліковим записом" : "Taught in Ukrainian · Sign-in required"}</small>
          </div>
          <img src="/assets/img/miltech.webp" alt={uk ? "Карта курсів академії" : "Academy course map"} width="1360" height="820" loading="lazy" />
        </a>
        <ul className="work-links__grid">
          {items.map((item) => {
            const [title, text] = item[locale];
            const href = item.id === "hub" ? urls.hub[locale] : urls[item.id];
            return (
              <li key={item.id} data-resource={item.id}>
                <a href={href}>
                  <div className="resource-visual" aria-hidden="true">
                    <ResourceArt id={item.id} />
                    <span>↗</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  {!uk && item.id !== "hub" && item.id !== "books" && <small>In Ukrainian</small>}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
