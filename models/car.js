let mongoose = require('mongoose');
let carModel = mongoose.Schema({
    make: String,
    model: String,
    year: String,
    specs: String,
    price: Number
},
{
    Collection: "cars"
});
module.exports = mongoose.model('Car', carModel);
