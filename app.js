if(process.env.NODE_ENV!="production"){
  require("dotenv").config();
};
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path=require("path");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const ExpressError=require("./utils/ExpressError.js");



const ListingRouter=require("./routes/listing.js");//to connect to router listing file
const ReviewRouter=require("./routes/review.js");//to connect to router review file
const UserRouter=require("./routes/user.js");//to connect to router user file



const flash=require("connect-flash");//in order to send flash messages in the website
const passport=require("passport");
const LocalStrategy=require("passport-local");
const User=require("./models/user.js");//consists of schema of input of user details


//flash messages are the one time messages , which will disappear after refreshing the site


//sessions in the project to get session id created and get stored in a cookie
const session=require("express-session");

const sessionOptions={
  secret:"secretcode",
  //the below code is written in order to avoid deprecations in express(terminal)
  resave:false,
  saveUninitialized:true,
  //to add cookie expire time and maxage we add the following code in to sessionOptions
  cookie:{
    expires:Date.now()+7*24*60*60*1000,
    maxAge:7*24*60*60*1000,
    httpOnly:true //in order to avoid cross scripting attacks(for security purposes only)
  }
};

app.use(session(sessionOptions));//to create session id
app.use(flash());//calling flash


app.use(passport.initialize());//to start the passport package
app.use(passport.session());//needs the session and id thats why it is written after session code
//because if there is no session is used then user need to log in again and again

passport.use(new LocalStrategy(User.authenticate()));//so passport package is called and used later ,username and password are stored in local db and verified them with mongodb by passportlocalmongoose which is done by the keyword authenticate

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


//middleware for flash
app.use((req,res,next)=>{
  res.locals.createRouteMsg=req.flash("success");//res.locals is used to pass the data to the ejs template
  //so that bulk info can be sent into the template (in this case data is sent to index route)
  res.locals.DeleteMsg=req.flash("error");
  res.locals.CurrUser=req.user;//in built feature of passport to retrive user info while requesting a service to the application
  next();
});
//mongo boiler code
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
};

//basic express commands 
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"/public")));


//in order to access the listing and review in routes folder
//by giving the starting of the url no need to write the url completely in router folder 
app.use("/listings",ListingRouter);
app.use("/listings/:id/reviews",ReviewRouter);
app.use("/",UserRouter);

app.get("/", (req, res) => {
    res.send("Hi, I am root");
});

//error handling------------------------------>
//Custom error(for incorrect route)
app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found!"));
});
//error middleware for errors inside the route
app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong!" } = err;
    res.status(statusCode).render("listings/error.ejs",{message});
});

app.listen(8080, () => {
    console.log("server is listening to port 8080");
});
