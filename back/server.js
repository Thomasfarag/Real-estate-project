require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require("path");
const app = express();
const fs = require("fs-extra");
const userRouter = require('./src/routes/userRoutes.js')
const propertyRouter = require('./src/routes/propertyRoutes.js')
const port = 4000;


app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://localhost:27017/Properties', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error);
  });
  app.use((err, req, res, next) => {
  console.error(err.stack);
  
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  
  res.status(statusCode).json({
    success: false,
    error: message
  });
});
app.use('/uploads', express.static(path.join(__dirname, 'public', 'uploads')));
app.use('/api/users',userRouter );
app.use('/api/properties',propertyRouter);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
