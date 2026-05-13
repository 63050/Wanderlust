const Listing=require("./models/listing.js");
const Review=require("./models/review.js");
const ExpressError=require("./utils/ExpressError.js");
const {listingSchema,reviewSchema}=require("./schema.js");


module.exports.isLoggedin=(req,res,next)=>{
     if(!req.isAuthenticated()){
      req.session.redirectUrl=req.originalUrl;//in order to save the url in a session
    req.flash("error","You should be logged in to add a new listing");
    return res.redirect("/login");
  }
  next();
};

//it is important to save the redirectUrl in locals because passport makes the redirectUrl empty
//so whenever we need to access the redirectUrl it will be undefined
//thats why we are saving it in local to not get deleted
//passport do this because to avoid session fixation attacks 
//that's why it creates new sessions after login so the redirecturl will be saved in old session which now expired
module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};



module.exports.isOwner = async (req, res, next) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);

    if (!listing.owner.equals(res.locals.CurrUser._id)) {
        req.flash("error", "You are not the owner of this listing");
        return res.redirect(`/listings/${id}`);
    }

    next();
};

//validation middleware for create and update route
module.exports.validateError=(req,res,next)=>{
  let {error}= listingSchema.validate(req.body);
  if(error){
    let errMsg=error.details.map((el)=>el).join(",");
    throw new ExpressError(400,errMsg);
  }else{
    next();
  }
};  



//validation middleware for reviews
module.exports.validateReview=(req,res,next)=>{
  let {error}= reviewSchema.validate(req.body);
  if(error){
    let errMsg=error.details.map((el)=>el).join(",");
    throw new ExpressError(400,errMsg);
  }else{
    next();
  }
};

//to delete review only by author
module.exports.isReviewAuthor = async (req, res, next) => {
    let { id, reviewId } = req.params;
    let review = await Review.findById(reviewId);

    if (!review.author.equals(res.locals.CurrUser._id)) {
        req.flash("error", "You are not the author of this review");
        return res.redirect(`/listings/${id}`);
    }

    next();
};
