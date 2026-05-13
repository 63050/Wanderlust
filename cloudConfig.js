const cloudinary = require("cloudinary").v2;//requring cloudinary
const { CloudinaryStorage } = require("multer-storage-cloudinary");//code to connect the config with multer

//moving crendetials(api and cloud details) from env file to cloudinary 
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
});
 //intializing the storage by passing all credentials, folder name, and formats of data to be stored
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'wanderlust_DEV',
    allowedFormats: ["png", "jpg", "jpeg"],
  },
});