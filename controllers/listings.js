const Listing = require ("../models/listing");

// Index Route
module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
};

// New Route (MUST be before the Show Route)
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

// Show Route
module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: {
          path: "author"
      }
    }).populate("owner");
      
    
    if (!listing) {
      req.flash("error", "Listing you requested for does not exist!");
      return res.redirect("/listings");
    }
  //   console.log(listing);     //imp print✅
    res.render("listings/show.ejs", { listing });
  };


// Create Route
  module.exports.createListing = async (req, res, next) => {
    let url = req.file.path;
    let filename = req.file.filename;
    // console.log(url, "..", filename);
    if (!req.body.listing) {
        throw new ExpressError(400, "Invalid Listing Data");
    }
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id; // Set owner to logged-in user
    newListing.image = {url,filename};
    await newListing.save();
    req.flash("success", "New Listing Created!");
    res.redirect("/listings");
};

// Edit Route
module.exports.renderEditForm = async (req, res, next) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        throw new ExpressError(404, "Listing Not Found!");
    }
    req.flash("success", " Listing Edit!");
    res.render("listings/edit.ejs", { listing });
};

// Update Route
// module.exports.updateListing = async (req, res, next) => {
//     let { id } = req.params;

//     // let listing = await Listing.findById(id);
//     // if (!listing.owner.equals(res.locals.currUser._id)) {
//     // req.flash("error", "You don't have permission to edit");
//     // return res.redirect(`/listings/${id}`);
//     // }

//     let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
//     if (typeof req.file !== "undefined") {
//       let url = req.file.path;
//       let filename = req.file.filename;
//       listing.image = { url, filename };
//       await listing.save();
//     }
//     // const listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
//     // if (!listing) {
//     //     throw new ExpressError(404, "Listing Not Found!");
//     // }
//     req.flash("success", " Listing Update!");
//     res.redirect(`/listings/${id}`);
// };
module.exports.updateListing = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

  if (typeof req.file !== "undefined") {
      let url = req.file.path;
      let filename = req.file.filename;
      listing.image = { url, filename };
      await listing.save();
  }

  req.flash("success", "Listing Updated");
  res.redirect(`/listings/${id}`);
};

// Delete Route
module.exports.destroyListing = async (req, res, next) => {
    let { id } = req.params;
    const deletedListing = await Listing.findByIdAndDelete(id);
    if (!deletedListing) {
        throw new ExpressError(404, "Listing Not Found!");
    }
    req.flash("success", " Listing Delete!");
    res.redirect("/listings");
};