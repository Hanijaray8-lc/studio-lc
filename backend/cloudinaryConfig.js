const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Make folder dynamic based on req.body.folder
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    const folder = req.query.folder || 'original-photos';
    return {
      folder: folder,
      allowed_formats: ['jpg', 'jpeg', 'png', 'webp']
    };
  }
});

module.exports = { cloudinary, storage };
