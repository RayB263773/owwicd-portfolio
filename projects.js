/*
  ДОБАВЛЕНИЕ ПРОЕКТА:
  1. Скопируй один объект внутри массива PROJECTS.
  2. Измени id, title, description, technologies и остальные поля.
  3. Для картинок укажи пути к файлам, например "assets/my-app.png".
  4. Сохрани файл и обнови сайт. Для GitHub Pages — сделай commit/push.

  Поля:
  id            уникальный адресный идентификатор (латиница, без пробелов)
  title         название
  category      короткая категория, например "DESKTOP APP"
  year          год
  description   короткое описание для карточки
  overview      подробное описание на странице проекта
  technologies  массив технологий
  github        ссылка на репозиторий
  cover         обложка (путь или URL)
  screenshots   массив изображений (пути или URL)
  video         необязательная ссылка на видео MP4 или YouTube embed
*/
window.PROJECTS = [
  {
    id: "sample-project",
    title: "Твой следующий проект",
    category: "COMING SOON",
    year: "2026",
    description: "Здесь появится описание твоей следующей разработки. Замени этот пример своим проектом.",
    overview: "Это демонстрационная карточка. Открой файл projects.js и замени этот объект информацией о своей разработке. Можно добавить описание, список технологий, скриншоты, видео и ссылку на GitHub.",
    technologies: ["C++", "Your technology"],
    github: "https://github.com/RayB263773",
    cover: "",
    screenshots: [],
    video: ""
  }
];