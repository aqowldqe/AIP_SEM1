var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница горного велосипеда */
router.get('/mountain', function(req, res, next) {
    res.send("<h1>Страница горного велосипеда</h1>")
});

/* Страница шоссейного велосипеда */
router.get('/road', function(req, res, next) {
    res.send("<h1>Страница шоссейного велосипеда</h1>")
});

/* Страница городского велосипеда */
router.get('/city', function(req, res, next) {
    res.send("<h1>Страница городского велосипеда</h1>")
});

/* Страница детского велосипеда */
router.get('/kids', function(req, res, next) {
    res.send("<h1>Страница детского велосипеда</h1>")
});

/* Страница электровелосипеда */
router.get('/electro', function(req, res, next) {
    res.send("<h1>Страница электровелосипеда</h1>")
});

module.exports = router;
