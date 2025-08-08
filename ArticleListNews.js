import React, { useEffect, useState } from "react";

function ArticleListNews() {
  const [articles, setArticles] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://api.thenewsapi.com/v1/news/top?api_token=bbd7b2bb-f8ef-485b-8e20-159803b9c23d&locale=us&limit=10")
      .then((res) => {
        if (!res.ok) throw new Error("Erreur lors du chargement des actualités.");
        return res.json();
      })
      .then((data) => setArticles(data.data || []))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div>
      <h2>📰 Dernières actualités</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ul>
        {articles.map((article, index) => (
          <li key={index}>
            <a href={article.url} target="_blank" rel="noopener noreferrer">
              <strong>{article.title}</strong>
            </a>
            <p>{article.snippet}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ArticleListNews;