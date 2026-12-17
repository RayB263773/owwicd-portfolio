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
    id: "minilibrary-web",
    title: "MiniLibrary-Web",
    category: "Website",
    year: "2026",
    description: "Простое клиент-серверное приложение, созданное для удобной публикации и чтения книг от других пользователей, а также создания собственного приватного хранилища книг.",
    overview: "Это простое клиент-серверное приложение, созданное для удобной публикации и чтения книг от других пользователей, а также создания собственного приватного хранилища книг. Для написания сервера был использован Crow и база данных PostgreSQL. работа с базой данных осуществляется при помощи libpqxx. Проект является учебным, и имеет большое количество недоработок",
    technologies: ["C++", "PostgreSQL", "Crow", "Docker", "HTML", "CSS", "Vanilla JS"],
    github: "https://github.com/RayB263773/minilibrary-web",
    cover: "/home/milky/Documents/Progamming/owwicd-portfolio/assets/cover_minilibrary.png",
    screenshots: ["/home/milky/Documents/Progamming/owwicd-portfolio/assets/screen_library_1.png",  "/home/milky/Documents/Progamming/owwicd-portfolio/assets/screen_library_2.png"],
    video: ""
  }
];
