import React from "react";
import { useParams, Link } from "react-router-dom";
import { getArticles } from "../useLocalStorage";

function ArticleDetail() {
  const { id } = useParams();
  const articles = getArticles();
  const article = articles[id];

  if (!article) {
    return <p>Article introuvable.</p>;
  }

  return (
    <div>
      <h2>{article.title}</h2>
      <p>{article.content}</p>
      <Link to="/">⬅️ Retour</Link>
    </div>
  );
}

export default ArticleDetail;