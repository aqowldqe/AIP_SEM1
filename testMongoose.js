const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');


var schema = mongoose.Schema({ name: String })


schema.methods.ring = function(){
    console.log(this.name + " звякнул звонком")
}


const Bike = mongoose.model('Bike', schema);


const bike = new Bike({ name: 'Stels' });
bike.save().then(() => bike.ring());
