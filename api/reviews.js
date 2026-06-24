const express = require("express")
const router = express.Router()



let reviews = [
  { id: 1, recipeId: 1, reviewer: "Sam", rating: 5, comment: "Restaurant quality." },
  { id: 2, recipeId: 1, reviewer: "Priya", rating: 4, comment: "Good but a little salty." },
  { id: 3, recipeId: 2, reviewer: "Alex", rating: 5, comment: "My new go-to." },
];

let nextReviewId = 4;

function validReview (req, res, next){
    const reviewer= req.body.reviewer
    const rating = Number(req.body.rating)
    const comment = req.body.comment
    if((reviewer && rating && comment && (rating => 1 && rating <=5))){
        next();
    }
    else{
        res.sendStatus(404)
    }

}


router.get("/:recipeID/reviews", (req, res, next) =>{
    try{

        const id = Number(req.params.recipeID)
        const matchedReviews = reviews.filter((review) => {
            return review.recipeId === id})
        
        res.json(matchedReviews)
        console.log(matchedReviews)
    } catch (error){
        next(error)
    }
})

router.post("/:recipeId/reviews", validReview, (req, res, next) => {
    try {
        console.log("i am here")
        const newReview = {};
        newReview.id = nextReviewId;

        Object.assign(newReview, req.body)

        reviews.push(newReview)

        nextReviewId++;

        res.json({
            Status: "Updated reviews",
            review: newReview,
            FullList: reviews

        })


        
        
    }catch (error){
        next(error)
    }
})

router.delete("/:recipeId/reviews/:id", (req, res, next) => {
    try {
        const id = Number(req.params.recipeId)

        const refreshedReviews = reviews.find((review) => review.id === id);

        if(!refreshedReviews){
            return res.sendStatus(404)
        }else{
            reviews.splice(reviews.indexOf(refreshedReviews), 1)
            return res.sendStatus(204)
        }
    } catch (error) {
        next(error)
    }

})


module.exports = router; 

