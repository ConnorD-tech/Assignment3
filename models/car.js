let mongoose = require('mongoose');
let carModel = mongoose.Schema({
    name: String,
    author: String,
    published: String,
    description: String,
    price: Number
},
{
    Collection: "cars"
});
module.exports = mongoose.model('Car', carModel);
