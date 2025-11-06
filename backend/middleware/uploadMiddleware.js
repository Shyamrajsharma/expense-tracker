const { now } = require("mongoose");
const multer = require("multer");

// configur storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, `uploads/`);
    },
    filename: (req, file, cb) => {
        cb(null, `${DATE.now()}-${file.originalname}`);
    },
})

// file filter
const fileFilter = (req,file,cb)=>{
    const allowTypes = ['image/jpeg','mage/png','image/jpg'];
    if(allowTypes.includes(file.mimetype)){
        cb(null,true);
    } else{
        cb(new Error('Only .jpeg, jpg & .png formats are allowed'), false);
    }
}
const upload = multer({storage,fileFilter});
module.exports = upload;
