const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  IDs: Number,
  Title: String,
  Category: String,
  Price: Number,
  Rating: Number,
  ImageUrl: String,
});

const RegisterSchema = new mongoose.Schema({
    fname: { type: String, required: true },
    lname: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true }
})

const Spices = mongoose.model('spices', ProductSchema);
const Paintings = mongoose.model('paintings', ProductSchema);
const Handicrafts = mongoose.model('handicrafts', ProductSchema);
const Textiles = mongoose.model('textiles', ProductSchema);
const CollectionOfRegister = mongoose.model("Registerdata", RegisterSchema);

module.exports = { Spices, Paintings, Handicrafts, Textiles, CollectionOfRegister};
