const path = require('path')
const multer = require('multer')

const Storage = multer.diskStorage(
  {
  destination: (req, file, cb) => {
    cb(null, "public/images");
  },
  filename: (req, file, cb) => {
    console.log('az multer',file);
    cb(null, file.fieldname + '-' + Math.floor(Math.random() * 10) + 100 + path.extname(file.originalname));
  },
});
 const upload = multer({
  storage: Storage,
}).single('file');

module.exports = upload