const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');


var Bike = require('./models/bike.js').Bike


var bike = new Bike({
      title: "Горный велосипед",
      nick: "mountain",
})


bike.save();
