import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getArticles } from "../useLocalStorage";

function ArticleList() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const data = getArticles();
    setArticles(data);
  }, []);

  return (
    <div>
      <h2>Liste des articles</h2>
      <Link to="/new">➕ Publier un article</Link>
      <ul>
        {articles.map((article, index) => (
          <li key={index}>
            <strong>{article.title}</strong>{" "}
            <Link to={`/article/${index}`}>Voir plus</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ArticleList;