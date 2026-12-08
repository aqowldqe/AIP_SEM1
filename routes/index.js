var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Велогараж' });
});

/* Страница горного велосипеда */
router.get('/mountain', function(req, res, next) {
  res.render('bike', {
     title: 'Горный велосипед',
     picture: '/images/mountain.svg',
     desc: 'Рассчитан на бездорожье: амортизационная вилка, широкие покрышки с протектором и дисковые тормоза. Подойдёт для лесных тропинок, холмов и каменистых спусков.'
  });
});

/* Страница шоссейного велосипеда */
router.get('/road', function(req, res, next) {
  res.render('bike', {
     title: 'Шоссейный велосипед',
     picture: '/images/road.svg',
     desc: 'Лёгкая рама, тонкие гладкие шины и изогнутый руль. Создан для скорости на асфальте и дальних поездок, где важна каждая секунда.'
  });
});

/* Страница городского велосипеда */
router.get('/city', function(req, res, next) {
  res.render('bike', {
     title: 'Городской велосипед',
     picture: '/images/city.svg',
     desc: 'Прямая посадка, крылья, багажник и фонарь. Удобен для ежедневных поездок на работу и неспешных прогулок по городу.'
  });
});

/* Страница детского велосипеда */
router.get('/kids', function(req, res, next) {
  res.render('bike', {
     title: 'Детский велосипед',
     picture: '/images/kids.svg',
     desc: 'Небольшая рама, защита цепи и съёмные боковые колёса. Помогает научиться кататься уверенно и безопасно.'
  });
});

/* Страница электровелосипеда */
router.get('/electro', function(req, res, next) {
  res.render('bike', {
     title: 'Электровелосипед',
     picture: '/images/electro.svg',
     desc: 'Мотор помогает крутить педали, а аккумулятор даёт запас хода в десятки километров. Лёгкий подъём в горку без усталости.'
  });
});

module.exports = router;
