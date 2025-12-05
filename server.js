const express = require('express');
const sequelize = require('./db/db');
const { errorHandler } = require('./middleware/errorHandler');
require('dotenv').config();
require("./models/contactModel");

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use("/api/contacts", require("./routes/contactRoutes"));
app.use(errorHandler);


sequelize.sync().then(() => {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
});
