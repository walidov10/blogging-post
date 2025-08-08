import React, { useEffect, useState } from "react";

function ArticleListTeslaNews() {
  const [articles, setArticles] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://newsapi.org/v2/everything?q=tesla&from=2025-07-07&sortBy=publishedAt&apiKey=866a4ce19858437da0a4cffb5ba15ddf")
      .then((res) => {
        if (!res.ok) throw new Error("Erreur lors du chargement des actualités Tesla.");
        return res.json();
      })
      .then((data) => setArticles(data.articles || []))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div>
      <h2>🚗 Actualités Tesla</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ul>
        {articles.map((article, index) => (
          <li key={index} style={{ marginBottom: "1rem" }}>
            <a href={article.url} target="_blank" rel="noopener noreferrer">
              <strong>{article.title}</strong>
            </a>
            <p>{article.description}</p>
            <small>{new Date(article.publishedAt).toLocaleString()}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ArticleListTeslaNews;
