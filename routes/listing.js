const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const catchAsync = require("../utils/catchAsync.js");
const ExpressError = require("../utils/ExpressError.js");

const { isLoggedIn , isOwner } = require("../middleware.js");
const listingController = require("../controllers/listings.js");

const multer  = require('multer')
const {storage} = require ("../cloudConfig.js");
const upload = multer({ storage })

// const { ListingSchema, reviewSchema } = require("../schema.js");
// const {listingSchema}  = require("./schema.js");
// const {reviewSchema}  = require("../schema.js");

const Listing = require("../models/listing.js");

// const validateListing = (req, res, next) => {
//     let { error } = listingSchema.validate(req.body);
//     if (error) {
//         let errMsg = error.details.map((el) => el.message).join(",");
//         throw new ExpressError(400, errMsg);
//     } else {
//         next();
//     }
// };

// app.use(passport.initialize());
// app.use(passport.session());

// // //SHORT FORM OF---//Index Route  //create Route(router.route)
// router
//     .route("/")
//     .get( catchAsync(listingController.index))
//     .post(isLoggedIn, upload.single("listing[image]"), catchAsync(listingController.createListing));
//     // .post(upload.single("listing[image]"),(req,res)=>{
//     //     res.send(req.file);
//     // });

// // Index Route
// router.get("/", catchAsync(listingController.index));


// // New Route (MUST be before the Show Route)
// router.get("/new", isLoggedIn, listingController.renderNewForm );

// Show Route (Must come AFTER /listings/new)
// router.get("/:id", catchAsync(async (req, res) => {
//     let { id } = req.params;
//     if (!mongoose.Types.ObjectId.isValid(id)) {
//         throw new ExpressError(400, "Invalid Listing ID");
//     }
//     const listing = await Listing.findById(id).populate("reviews").populate("owner");
//     // const listing = await Listing.findById(id).populate("reviews");
//     // const listing = await Listing.findById(req.params.id).populate("owner").populate("reviews");
//     if (!listing) {
//         throw new ExpressError(404, "Listing Not Found!");
//     }
//     if (!listing) {
//         req.flash("error", "Listing you requested for does not exist!");
//         res.redirect("/listings");
//     }
//     console.log(listing);
//     res.render("listings/show.ejs", { listing });
// }));

// // Show Route
// router.get(
//     "/:id",
//     catchAsync(listingController.showListing)
// );


// Create Route
// router.post("/", isLoggedIn, catchAsync(async (req, res, next) => {
//     if (!req.body.listing) {
//         throw new ExpressError(400, "Invalid Listing Data");
//     }
//     const newListing = new Listing(req.body.listing);
//     await newListing.save();
//     req.flash("success", "New Listing Created!");
//     res.redirect("/listings");
// }));

// router.post("/", isLoggedIn, catchAsync(listingController.createListing));
// router.post("/", upload.single("listing[image]"),(req,res)=>{
//     res.send(req.file);
// });

// // Edit Route
// router.get("/:id/edit", isLoggedIn, isOwner, catchAsync(listingController.renderEditForm)); 

// // Update Route
// router.put("/:id", isLoggedIn, isOwner, catchAsync(listingController.updateListing));

// // Delete Route
// router.delete("/:id", isLoggedIn, isOwner, catchAsync(listingController.destroyListinng));


// module.exports = router;



// //SHORT FORM OF---//Index Route  //create Route(router.route)
router
    .route("/")
    .get( catchAsync(listingController.index))
    .post(isLoggedIn, upload.single("listing[image]"), catchAsync(listingController.createListing));
    // .post(upload.single("listing[image]"),(req,res)=>{
    //     res.send(req.file);
    // });

//SHORT FORM OF---//New Route 
router.get("/new", isLoggedIn, listingController.renderNewForm );

//SHORT FORM OF---//show Route  //update Route //Delete Route
router
    .route("/:id")
    .get(catchAsync(listingController.showListing))
    .put(isLoggedIn, isOwner, upload.single("listing[image]"), catchAsync(listingController.updateListing))
    .delete(isLoggedIn, isOwner, catchAsync(listingController.destroyListing));

// Edit Route
router.get("/:id/edit", isLoggedIn, isOwner, catchAsync(listingController.renderEditForm)); 



module.exports = router;
