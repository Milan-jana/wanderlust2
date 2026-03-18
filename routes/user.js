const express = require("express");
const router = express.Router();
const User = require ("../models/user.js");
const catchAsync = require("../utils/catchAsync");
const passport = require("passport");
const {saveRedirectUrl} = require("../middleware.js");

const userController = require("../controllers/users.js");

router.get("/signup", userController.renderSignupForm);


router.post(
    "/signup",
    catchAsync(userController.signup)
);


router.get("/login",userController.renderLoginForm );



// router.post(
//     "/login",
//     passport.authenticate("local", {
//         failureRedirect: "/login",
//         failureFlash: true
//     }),
//     async (req, res) => {
//         req.flash("success", "Welcome back to Wanderlust!");
//         res.redirect("/listings");
//     }
// );

router.post(
    "/login",
    saveRedirectUrl,
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true,
    }),
    userController.login
);


router.get("/logout",userController.logout );

module.exports = router;

//username- milu password- milu