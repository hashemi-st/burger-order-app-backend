const db = require("../model/db");

class OrderControllers {
  static async orderList(req, res) {
    let result;
    try {
      result = db.getAllOrders();
    } catch (e) {
      res.status(400).send(e.message);
    }
    res.status(200).json({ result });
  }
  static async saveOrder(req, res) {
    let result;
    try {
      db.saveOrder(req.body);
      result = db.getAll();
    } catch (e) {
      res.status(400).send("Invalid data request!");
    }
    res.status(200).json({ result: result.data });
  }
  static async ingredient(req, res) {
    let result;
    try {
      result = db.getAll();
      const length = result.data.length;

      result = result.data[length - 1].ingredients;
      
    } catch (e) {
      res.status(400).send(e.message);
    }
    res.status(200).json({ result });
  }
  static async getPrice(req, res) {
    let result;
    try {
      result = db.getAll();
      const length = result.data.length;
      result = result.data[length - 1].price;
    } catch (e) {
      res.status(400).send(e.message);
    }
    res.status(200).json({ result });
  }
}

module.exports = OrderControllers;
