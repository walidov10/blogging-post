export function getArticles() {
  const stored = localStorage.getItem("articles");
  return stored ? JSON.parse(stored) : [];
}

export function saveArticles(articles) {
  localStorage.setItem("articles", JSON.stringify(articles));
}