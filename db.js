const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    mongoose.connect('mongodb://localhost:27017/Gitag')
    .then(() => {
        console.log("connected succsesfully to DB");
    })
    .catch((e) => {
        console.log("Failed to connect", e);
    })
  } catch (err) {
    console.error('MongoDB Connection Error:', err);
  }
};



module.exports = connectDB;
