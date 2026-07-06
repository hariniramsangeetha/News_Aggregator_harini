const express = require('express');
const router = express.Router();
const {
  getTopHeadlines,
  searchNews,
  saveArticle,
  getSavedArticles,
} = require('../controllers/newsController');

router.get('/top-headlines', getTopHeadlines);
router.get('/search', searchNews);
router.post('/save', saveArticle);
router.get('/saved', getSavedArticles);

module.exports = router;