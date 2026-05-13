const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");

const Listing=require("../models/listing.js");
const {isLoggedin,isOwner,validateError}=require("../middleware.js");
const listingController=require("../controllers/listing.js");
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })





//Index route
router
.route("/")
.get(wrapAsync(listingController.index))
// .post(isLoggedin,validateError,
//   wrapAsync(listingController.createListing));
.post(upload.single("listing[image]"),(req,res)=>{
  res.send(req.file);
})

//new route
router.get("/new",isLoggedin,listingController.renderNewForm);

//show ,upadate and delete routes
router
.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(
  isLoggedin,
  isOwner,
  validateError,
  wrapAsync(listingController.updateListing))
.delete(isLoggedin,isOwner,wrapAsync(listingController.deleteListing));



//edit route
router.get("/:id/edit",isLoggedin,isOwner,wrapAsync(listingController.renderEditForm));

module.exports=router;