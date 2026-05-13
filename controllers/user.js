const User=require("../models/user.js");

module.exports.renderSignupForm=(req,res)=>{
    res.render("users/signup.ejs");

};
module.exports.Signup=async (req, res) => {
    try{      
    let { username, email, password } = req.body;

  const newUser = new User({ email, username });
  const registeredUser = await User.register(newUser, password);

  console.log(registeredUser);
  //after sign up user need to again add his/her details back in login portal inorder to get logged in
  //so we use req.login feature of passport which makes the req.user work
  //the below code helps us to automatically login after signup
  req.login(registeredUser,(err)=>{
    if(err){
      next(err);

    }
      req.flash("success", "Welcome to Wanderlust!");
      res.redirect("/listings");

  })}

  catch(err){
    req.flash("error",err.message);
    res.redirect("/signup");
  }

};

module.exports.renderLoginForm=(req,res)=>{
    res.render("users/login.ejs");

};
module.exports.Login=async (req, res) => {
    req.flash("success","Welcome back to Wanderlust!");
    res.redirect(res.locals.redirectUrl||"/listings");//is logged doesnot work for home screen so middleware is not called and no originalUrl is stored.
    //listings is used when middleware is not called
  };

module.exports.Logout=(req, res, next) => {
  req.logout((err) => {//passport have default option to logout the user
    if (err) { //mostly err wont be triggered 
      return next(err);
    }
    req.flash("success", "You are logged out!");
    res.redirect("/listings");
  });
};

