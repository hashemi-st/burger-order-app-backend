const OrderControllers = require( '../controllers/order-controllers.js');
const express =require("express") ;
const tryCatch =require('../utils/tryCatch.js') ;

const orderRoutes = express.Router();

orderRoutes.get("/api/v1/orders", tryCatch(OrderControllers.orderList))
orderRoutes.post("/api/v1/orders", tryCatch(OrderControllers.saveOrder))
orderRoutes.get("/api/v1/ingredients", tryCatch(OrderControllers.ingredient))
orderRoutes.get("/api/v1/price", tryCatch(OrderControllers.getPrice))


module.exports = orderRoutes; 





  