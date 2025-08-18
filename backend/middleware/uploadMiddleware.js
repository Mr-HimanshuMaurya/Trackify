import multer from "multer";
import {CloudinaryStorage} from "multer-storage-cloudinary";
import cloudinary from '../config/cloudinary.js';

const storage = new CloudinaryStorage({
    cloudinary,
    params:{
    folder: "trackify_uploads",
    allowed_formats: ['jpg', 'png', 'jpeg'],
    },
})

const upload = multer({ storage});
export default upload;
// Configure storage
// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         cb(null, "uploads/");
//     },
//     filename: (req, file, cb) => {
//         cb(null, `${Date.now()}-${file.originalname}`);
//     },
// });

// // File filter
// const fileFilter = (req, file, cb) => {
//     const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
//     if (allowedTypes.includes(file.mimetype)) {
//         cb(null, true);
//     } else {
//         cb(new Error("Only .jpeg, .jpg, and .png formats are allowed"), false);
//     }
// };


