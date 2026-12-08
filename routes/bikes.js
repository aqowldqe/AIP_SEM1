var express = require('express');
var router = express.Router();
var Bike = require('../models/bike').Bike;
var checkAuth = require("../middlewares/checkAuth.js");

/* Страница велосипедов */
router.get("/:nick", checkAuth, async function(req, res, next) {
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
