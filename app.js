if(process.env.NODE_ENV != "production") {
    require("dotenv").config();
}

// console.log(process.env.CLOUD_NAME);

const express = require("express");
const app = express();
const mongoose = require("mongoose");
// const Listing = require("./models/listing.js");
const methodOverride = require("method-override");
//
const ejsMate = require("ejs-mate");



// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const dbUrl = process.env.ATLASDB_URL;
const path = require("path");

// const catchAsync = require("./utils/catchAsync");
const ExpressError = require("./utils/ExpressError");

// const Review = require("./models/review.js");  //  No .js extension needed

/// const {listingSchema}  = require("./schema.js");
// const {reviewSchema}  = require("./schema.js");


const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

const session = require("express-session");
const MongoStore = require('connect-mongo');
const flash = require("connect-flash");

const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const User = require("./models/user.js");



main()
    .then(() => {
        console.log("connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });

    async function main() {
    // await mongoose.connect(MONGO_URL);
    await mongoose.connect(dbUrl);
    // async function main() {
    //     await mongoose.connect(dbUrl, {
    //      useNewUrlParser: true,
    //      useUnifiedTopology: true,

    // });
    

};

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true })); // For form data
app.use(methodOverride("_method"));
//
app.engine('ejs',ejsMate);
app.use(express.static(path.join(__dirname,"/public")));



/// const validateListing = (req, res, next) => {
//     let { error } = listingSchema.validate(req.body);
//     if (error) {
//         let errMsg = error.details.map(el => el.message).join(",");  // Fixed arrow function syntax
//         throw new ExpressError(400, errMsg);
//     } else {
//         next();
//     }
// };

// const validateReview = (req, res, next) => {
//     let { error } = reviewSchema.validate(req.body);
//     if (error) {
//         let errMsg = error.details.map((el) => el.message).join(",");
//         throw new ExpressError(400, errMsg);
//     } else {
//         next();
//     }
// };

const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {
        secret: process.env.SECRET,
    },
    touchAfter: 24 * 3600,
});

store.on("error", () => {
    console.log("ERROR IN MONGO SESSION STORE", err);
});

const sessionOptions = {
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    }
};

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user ;
    next();
});

// app.get("/demoser", async (req, res) => {
//     let fakeUser = new User({
//         email: "student@gmail.com",
//         username: "delta-student",
//     });

//     let registeredUser = await User.register(fakeUser, "helloworld");
//     res.send(registeredUser);
// });


app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);


// // app.get("/testListing", async (req, res) => {
// //     let sampleListing = new Listing({
// //         title: "My New Villa",
// //         description: "By the beach",
// //         price: 1200,
// //         location: "Calangute, Goa",
// //         country: "India",
// //     });

// //     await sampleListing.save();
// //     console.log("sample was saved");
// //     res.send("successful testing");
// // });

// // Index Route
// app.get("/listings", catchAsync(async (req, res) => {
//     const allListings = await Listing.find({});
//     res.render("listings/index.ejs", { allListings });
// }));


// // New Route (MUST be before the Show Route)
// app.get("/listings/new", (req, res) => {
//     res.render("listings/new.ejs");
// });

// // Show Route (Must come AFTER /listings/new)
// app.get("/listings/:id", catchAsync(async (req, res) => {
//     let { id } = req.params;
//     if (!mongoose.Types.ObjectId.isValid(id)) {
//         throw new ExpressError(400, "Invalid Listing ID");
//     }
//     const listing = await Listing.findById(id).populate("reviews");
//     if (!listing) {
//         throw new ExpressError(404, "Listing Not Found!");
//     }
//     res.render("listings/show.ejs", { listing });
// }));


// // Create Route
// app.post("/listings", catchAsync(async (req, res, next) => {
//     if (!req.body.listing) {
//         throw new ExpressError(400, "Invalid Listing Data");
//     }
//     const newListing = new Listing(req.body.listing);
//     await newListing.save();
//     res.redirect("/listings");
// }));

// // Edit Route
// app.get("/listings/:id/edit", catchAsync(async (req, res, next) => {
//     let { id } = req.params;
//     const listing = await Listing.findById(id);
//     if (!listing) {
//         throw new ExpressError(404, "Listing Not Found!");
//     }
//     res.render("listings/edit.ejs", { listing });
// }));

// // Update Route
// app.put("/listings/:id", catchAsync(async (req, res, next) => {
//     let { id } = req.params;
//     const listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
//     if (!listing) {
//         throw new ExpressError(404, "Listing Not Found!");
//     }
//     res.redirect(`/listings/${id}`);
// }));

// // Delete Route
// app.delete("/listings/:id", catchAsync(async (req, res, next) => {
//     let { id } = req.params;
//     const deletedListing = await Listing.findByIdAndDelete(id);
//     if (!deletedListing) {
//         throw new ExpressError(404, "Listing Not Found!");
//     }
//     res.redirect("/listings");
// }));


// // Reviews
// // Post Route
// app.post(
//     "/listings/:id/reviews",
//     validateReview,
//     catchAsync(async (req, res) => {
//         let listing = await Listing.findById(req.params.id);
//         let newReview = new Review(req.body.review);

//         listing.reviews.push(newReview);

//         await newReview.save();
//         await listing.save();
//         // console.log("new review saved");
//         // res.send("new review saved");
//         res.redirect(`/listings/${listing._id}`);
//     })
// );

// // Delete Review Route
// app.delete(
//     "/listings/:id/reviews/:reviewId",
//     catchAsync(async (req, res) => {
//         let { id, reviewId } = req.params;

//         await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
//         await Review.findByIdAndDelete(reviewId);

//         res.redirect(`/listings/${id}`);
//     })
// );

// app.get("/", (req, res) => {
//     res.send("Hi, I am root");
// });

app.get("/", (req, res) => {
    res.redirect("/listings");
});

app.use((err, req, res, next) => {
    const { statusCode = 500, message = "Something went wrong!" } = err;
    res.status(statusCode).render("error.ejs", { message, statusCode });
});

app.listen(8080, () => {
    console.log("server is listening to port 8080");
});
