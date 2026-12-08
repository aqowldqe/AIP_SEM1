const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');

const Bike = mongoose.model('Bike', { name: String });

const bike = new Bike({ name: 'Stels' });
bike.save().then(() => console.log('Дзинь'));
