const UserControllers = require( '../controllers/user-controllers.js');
const express =require("express") ;
const tryCatch =require('../utils/tryCatch.js') ;
const upload = require('../utils/upload.js');

const userRoutes = express.Router();

userRoutes.post("/api/v1/login", tryCatch(UserControllers.login))
userRoutes.post("/api/v1/upload-image", upload, tryCatch(UserControllers.upload))
userRoutes.post("/api/v1/edit-user", tryCatch(UserControllers.editUser))
userRoutes.get("/api/v1/get-image", tryCatch(UserControllers.getImage))
userRoutes.get("/api/v1/get-user", tryCatch(UserControllers.getUser))

module.exports = userRoutes; 