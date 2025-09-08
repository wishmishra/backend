const express = require('express');
const cors = require('cors');

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes'); 
const mailRoutes = require("./routes/mailRoutes"); 

const app = express();

app.use(cors());
app.use(express.json());

// Mount routes
app.use('/api', userRoutes);
app.use('/api', productRoutes); 
app.use("/api", mailRoutes); 

module.exports = app;