const express = require('express');

const app = express();

const cookieParser = require("cookie-parser");
const path = require('path');
const connectDB = require("./config/connectdb");
const sequelize = require("./config/db");

require('./models/user.model');
require('./models/group.model');

// require("./cron/payment-reminder");


app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const configRouter = require('./routes/config.routes');

app.use("", authRoutes);
app.use("",userRoutes);
app.use("",configRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

sequelize.authenticate()
.then(async () => {

  console.log("Database Connected");

  // Sync Models
  await sequelize.sync();

  console.log("Tables Synced");

})
.catch((err) => {
  console.log("DB Error:", err.message);
});

app.use((req, res) => {
  res.status(404).send('Page Not Found');
});

// xlyn qwrv njyw civi
