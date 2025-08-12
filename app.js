const express = require('express')
const cors = require('cors');
const app = express()
app.use(express.json())
app.use(cors());
const connectDB = require('./db');
const productRoutes = require('./routes/productRoutes');

connectDB();
app.use('/api', productRoutes);


app.get('/', function (req, res) {
    res.send('Hello World')
})

app.listen(3000, () => {
    console.log("server is listing on port 3000");
})