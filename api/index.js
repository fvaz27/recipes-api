const express = require("express");
const router = express.Router()

const recipeRouter = require("./recipes")
router.use("/recipes", recipeRouter)

const reviewRouter = require("./reviews")

router.use("/recipes", recipeRouter)
router.use("/recipes", reviewRouter)
router.use("/reviews", reviewRouter)





module.exports = router;