require("dotenv").config();
const express = require("express");
// const db = require("./model/db.js");
const userRoutes = require("./routes/user-routes.js");
const orderRoutes = require("./routes/order-routes.js");

const app = express();
app.use(express.json());
app.use("/images", express.static("public/images"));
app.use(express.urlencoded({ extended: false }));

const getRoute = express.Router();

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "*");
  res.setHeader("Access-Control-Allow-Methods", "*");
  next();
});

app.use(userRoutes);
app.use(orderRoutes);

getRoute.get("/api/v1/ingredients", (req, res) => {
  let result;
  try {
    result = db.getAll();
    const length = result.data.length

    result = result.data[length-1].ingredients
  } catch (e) {
    res.status(400).send(e.message);
  }
  res.json({result});
});


getRoute.get("/api/v1/price", (req, res) => {
  let result;
  try {
    result = db.getAll();
    const length = result.data.length

    result = result.data[length-1].price
  } catch (e) {
    res.status(400).send(e.message);
  }
  res.json({result});
});

app.use(getRoute);
app.listen(8000);
