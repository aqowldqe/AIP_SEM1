var express = require('express');
var router = express.Router();
var Bike = require('../models/bike').Bike;

/* GET bikes listing. */
router.get('/', function(req, res, next) {
    res.send('Новый маршрутизатор, для маршрутов, начинающихся с bikes');
});

/* Страница велосипедов */
router.get("/:nick", async function(req, res, next) {
  try {
    var bikes = await Bike.find({nick: req.params.nick});
    console.log(bikes)
    if (!bikes.length) return next(new Error("Нет такого велосипеда в нашем гараже"))
    var bike = bikes[0];
    res.render('bike', {
      title: bike.title,
      picture: bike.avatar,
      desc: bike.desc
    })
  } catch (err) {
    next(err)
  }
});

module.exports = router;
