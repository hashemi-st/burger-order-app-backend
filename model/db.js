const fs = require("fs");
const database = process.env.DB_NAME;

function createDB() {
  if (fs.existsSync(database)) {
    console.log("already exist");
    return false;
  }
  try {
    fs.writeFileSync(database, "[]", "utf-8");
    console.log("file successfully created");
    return true;
  } catch (e) {
    throw new Error("can not create file");
  }
}

function resetDB() {
  try {
    fs.writeFileSync(database, "[]", "utf-8");
    console.log("database successfully was reset");
    return true;
  } catch (e) {
    throw new Error("can not create file");
  }
}

function DBExist() {
  if (fs.existsSync(database)) {
    return true;
  } else {
    return false;
  }
}

function getAll() {
  let data;
  if (fs.existsSync(database)) {
    data = fs.readFileSync(database, "utf-8");
  } else {
    createDB();
    return [];
  }
  try {
    data = JSON.parse(data);
    return data;
  } catch (e) {
    throw new Error("syntax error in database");
  }
}

function getAllOrders() {
  let data;
  if (fs.existsSync(database)) {
    data = fs.readFileSync(database, "utf-8");
  } else {
    throw new Error("there is not any orders");
  }
  try {
    data = JSON.parse(data);
    return data.data;
  } catch (e) {
    throw new Error("syntax error in database");
  }
}

function saveOrder(content) {

  let newData = null;
  try {
    newData = JSON.parse(fs.readFileSync(database, "utf-8"));
    
  } catch (e) {
    console.log(e);
  }

  let data = {
    ingredients: {
      cheese: 0,
      meat: 0,
      mushroom: 0,
      salad: 0,
    },
    price: 0,
    formData: {
      deliveryMethod: "",
      email: "",
      name: "",
      street: "",
      tel: "",
      zipCode: "",
      status: "",
      code: "",
    },
  };

  data.ingredients = {
    cheese: content.ingredients.cheese,
    meat: content.ingredients.meat,
    mushroom: content.ingredients.mushroom,
    salad: content.ingredients.salad,
  };
  data.formData = {
    deliveryMethod: content.formData.deliveryMethod,
    email: content.formData.email,
    name: content.formData.name,
    street: content.formData.street,
    tel: content.formData.tel,
    zipCode: content.formData.zipCode,
    status: content.formData.status,
    code: content.formData.code,
  };
  data.price = content.price;
  newData.data.push({ ingredients:data.ingredients,formData:data.formData, price:data.price});
  dataForSend = JSON.stringify(newData, null, "   ");
  try {
    fs.writeFileSync(database, dataForSend, "utf-8");
    return true;
  } catch (e) {
    throw new Error("syntax error in database and can not save data");
  }
}

function saveImageUser(content) {
  let data = [];
  try {
    data = JSON.parse(fs.readFileSync(database, "utf-8"));
  } catch (e) {
    console.log(e);
  }

  const editedData = { ...data, image: content };

  dataForSend = JSON.stringify(editedData, null, "   ");
  try {
    fs.writeFileSync(database, dataForSend, "utf-8");
    return true;
  } catch (e) {
    throw new Error("syntax error in database and can not save data");
  }
}

function getImageUser() {
    try {
      const data = JSON.parse(fs.readFileSync(database, "utf-8"));
      return data
    } catch (e) {
      console.log(e);
    } 
  }
  function readUsername() {
    try {
      const data = JSON.parse(fs.readFileSync(database, "utf-8"));
      return data
    } catch (e) {
      console.log(e);
    } 
  }
function login(username, password) {  
  let data;
  if (fs.existsSync(database)) {
    data = fs.readFileSync(database, "utf-8");
  } else {
    throw new Error("there is not any orders");
  }

  try {
    data = JSON.parse(data);
    if (
      data.user.password === password &&
      data.user.username === username
    ) {
      return data.user;
    } else {
      return false;
    }
  } catch (e) {
    throw new Error("syntax error in database");
  }
}

function saveUser(content) {
  let newData = null;
  try {
    newData = JSON.parse(fs.readFileSync(database, "utf-8"));   
  } catch (e) {
    console.log(e);
  }

  const user = {
    "username": content.username === "" ? newData.user.username : content.username,
    "tel": content.tel === "" ? newData.user.tel : content.tel,
    "email": content.email === "" ? newData.user.email : content.email,
    "address": content.address === "" ? newData.user.address : content.address,
    "password": newData.user.password
  };

  newData.user = user;
  dataForSend = JSON.stringify(newData, null, "   ");
  try {
    fs.writeFileSync(database, dataForSend, "utf-8");
    return newData.user;
  } catch (e) {
    throw new Error("syntax error in database and can not save data");
  }
}

module.exports = {
  createDB,
  resetDB,
  DBExist,
  getAllOrders,
  saveOrder,
  getAll,
  login,
  saveImageUser,
  getImageUser,
  saveUser,
  readUsername
};
