import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getArticles, saveArticles } from "../useLocalStorage";

function NewArticleForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      setMessage("❌ Les deux champs sont obligatoires.");
      return;
    }

    const newArticle = { title, content };
    const articles = getArticles();
    articles.push(newArticle);
    saveArticles(articles);

    setMessage("✅ Article publié !");
    setTitle("");
    setContent("");

    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  return (
    <div>
      <h2>Nouvel Article</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Titre"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        /><br />
        <textarea
          placeholder="Contenu"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        /><br />
        <button type="submit">Publier</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default NewArticleForm;