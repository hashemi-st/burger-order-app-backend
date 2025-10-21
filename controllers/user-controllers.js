const db = require("../model/db");

class UserControllers {
  static async login(req, res) {
    const { username, password } = req.body;
    const user = db.login(username, password);
    if (user) {
      res
        .status(200)
        .json({
          username: user.username,
          tel: user.tel,
          email: user.email,
          address: user.address,
        });
    } else {
      res.status(401).json({ message: "user not found" });
    }
  }

  static async upload(req, res) {
    if (req.file) {
      const path = req.file.path.replace(/^public\\/, "");
      db.saveImageUser(path);
      res.json({ imageUrl: path });
    }
  }

  static async getImage(req, res) {
    let result;
    try {
      result = db.getImageUser();
    } catch (e) {
      res.status(400).send(e.message);
    }
    res.json({ image: result.image });
  }

  static async editUser(req, res) {
    let result;
    try {
      result = db.saveUser(req.body);
    } catch (e) {
      res.status(400).send(e.message);
    }
    res.json({
      username: result.username,
      tel: result.tel,
      email: result.email,
      address: result.address,
    });
  }

  static async getUser(req, res) {
    let result;
    try {
      result = db.getAll();
    } catch (e) {
      res.status(400).send("Invalid data request!");
    }
    res.status(200).json({ result: result.user });
  }
}

module.exports = UserControllers;
