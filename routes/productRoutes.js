const express = require('express');
// const mongoose = require('mongoose');
const { Spices, Paintings, Handicrafts, Textiles, CollectionOfRegister} = require('../models/ProductModel');

const router = express.Router();

// 🟢 GET - Fetch Spices
router.get('/getSpicesdata', async (req, res) => {
  try {
    const spices = await Spices.find();
    res.status(200).json(spices);
  } catch (error) {
    console.error('❌ Error fetching spices data:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

// 🟢 GET - Fetch Paintings
router.get('/getPaintingsdata', async (req, res) => {
  try {
    const paintings = await Paintings.find();
    res.status(200).json(paintings);
  } catch (error) {
    console.error('❌ Error fetching paintings data:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

// 🟢 GET - Fetch Handicraft
router.get('/getHandicraftdata', async (req, res) => {
  try {
    const handicraft = await Handicrafts.find(); // ✅ Fixed model name
    res.status(200).json(handicraft); // ✅ Fixed response variable
  } catch (error) {
    console.error('❌ Error fetching Handicraft data:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

// 🟢 GET - Fetch Textiles
router.get('/getTextilesdata', async (req, res) => { // ✅ Fixed route name
  try {
    const textiles = await Textiles.find(); // ✅ Corrected model name
    res.status(200).json(textiles); // ✅ Corrected response variable
  } catch (error) {
    console.error('❌ Error fetching Textiles data:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

///Aditya's code

router.get('/get-register-data', async (req, res) => {
  const view = await CollectionOfRegister.find();
  res.status(200).json(view);
})

router.post('/check-login-data', async (req, res) => {
  const { email, password } = req.body;

  try {
      const data = await CollectionOfRegister.findOne({ email, password });
      if (!data) {
          console.log("User not found, proceed with registration.");
          res.status(400).json({ message: 'User does not exist, proceed with registration.' });
      } else {
          res.status(200).json({ message: 'User already exists.' });

      }
  } catch (error) {
      res.status(500).json({ message: 'Server error' });
  }
});

router.post("/check-register-data", async (req, res) => {

  const { fname, lname, email, password } = req.body;

  try {
      const data = await CollectionOfRegister.findOne({ fname, lname, email, password });
      if (!data) {
          res.status(200).json("Data is stored");
      } else {
          res.status(400).json("Data is not stored");
      }
  } catch (error) {
      console.log("error while registration", error);
  }
})

router.post("/post-register-data", async (req, res) => {
  const { fname, lname, email, password } = req.body;

  try {

      const Input = new CollectionOfRegister({ fname, lname, email, password });
      const saved = await Input.save();
      res.status(200).json(saved);


  } catch (error) {
      res.status(500).json({ message: "Failed to register data", error: error.message })
     console.log("error while posting registration data", error);
  }
})

module.exports = router;
