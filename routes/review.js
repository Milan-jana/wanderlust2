const express = require("express");
// const mongoose = require("mongoose");
// const router = express.Router();
const router = express.Router({ mergeParams: true }); // 👈 important!
const catchAsync = require("../utils/catchAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {reviewSchema}  = require("../schema.js");

const Listing = require("../models/listing.js");   // ✅ Only this one
const Review = require("../models/review.js");     // ✅ Also this!

const {isLoggedIn, isReviewAuthor} = require ("../middleware.js");
const reviewController = require ("../controllers/reviews.js");


const validateReview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};



// Reviews
// Post Route
router.post(
    "/",
    isLoggedIn,
    validateReview,
    catchAsync(reviewController.createReview)
);

// Delete Review Route
router.delete(
    "/:reviewId",
    isLoggedIn,
    isReviewAuthor,
    catchAsync(reviewController.destroyReview)
);

module.exports = router;