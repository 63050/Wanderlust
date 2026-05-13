const express=require("express");
const router=express.Router();
const passport=require("passport");
const User=require("../models/user.js");
const { saveRedirectUrl } = require("../middleware.js");
const userController=require("../controllers/user.js");


//routes for signup
router
.route("/signup")
.get(userController.renderSignupForm)
.post(userController.Signup );

//routes for login
router
.route("/login")
.get(userController.renderLoginForm)
.post(
  saveRedirectUrl,
  passport.authenticate("local", {  //used as authentication middleware
    failureRedirect: "/login", //if login fails it again redirects to the same login page
    failureFlash: true, //sends the message regarding the status of the login
  }),userController.Login
  );



//route for logout
router.get("/logout",userController.Logout);


module.exports= router;