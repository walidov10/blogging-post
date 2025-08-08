import React from "react";
import {  Routes, Route } from "react-router-dom";
import ArticleList from "./components/ArticleList";
import ArticleDetail from "./components/ArticleDetail";
import NewArticleForm from "./components/NewArticleForm";
import ArticleListNews from "./components/ArticleListNews";
import ArticleListTeslaNews from "./components/ArticleListTeslaNews";


function App() {
  return (
    
    
        <Routes>
           <Route path="/" element={<ArticleList />} />
          <Route path="/article/:id" element={<ArticleDetail />} />
          <Route path="/new" element={<NewArticleForm />} />
          <Route path="/news" element={<ArticleListNews />} /> 
        </Routes>
        

      
      
    
   

     
   
  
  );
  
}




export default App;
