const express=require("express");
const router=express.Router({mergeParams:true});//to make the id pass through different js files
const wrapAsync=require("../utils/wrapAsync.js");

const Review=require("../models/review.js");
const Listing=require("../models/listing.js");
const {validateReview,isLoggedin,isReviewAuthor}=require("../middleware.js");

const reviewController=require("../controllers/review.js");


//post route
router.post("/",isLoggedin,validateReview,wrapAsync(reviewController.createReview));

//Delete review route
router.delete("/:reviewId",isLoggedin,isReviewAuthor,reviewController.deleteReview);

module.exports=router;