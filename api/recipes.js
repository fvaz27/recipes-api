const express = require("express")
const router = express.Router()

let recipes = [
  { id: 1, title: "Spaghetti Carbonara", cuisine: "Italian", minutes: 25, servings: 4, vegetarian: false },
  { id: 2, title: "Chana Masala", cuisine: "Indian", minutes: 35, servings: 4, vegetarian: true },
  { id: 3, title: "Fish Tacos", cuisine: "Mexican", minutes: 20, servings: 3, vegetarian: false },
  { id: 4, title: "Margherita Pizza", cuisine: "Italian", minutes: 40, servings: 2, vegetarian: true },
  { id: 5, title: "Pad Thai", cuisine: "Thai", minutes: 30, servings: 2, vegetarian: false },
];

let nextId = 6;

function validRecipe (req, res, next){
    const title = req.body.title
    const cuisine = req.body.cuisine
    if((title && cuisine)){
        next();
    }else{
        res.sendStatus(404)
    }

}



router.get("/", (req, res, next) =>{

    try {
        return res.json(recipes)
    } catch (error) {
        next(error)
    }
})

router.get("/:id", (req, res, next) =>{

   try {
        // throw new Error("Error Try Again")
        const id = Number(req.params.id);
    
        const newRecipe = recipes.find((recipe) => recipe.id === id)
        if(!newRecipe){
        res.sendStatus(404)
        }else{
        res.json(newRecipe)
        }


   } catch (error) {
    next(error)
   }
    
})

router.post("/", validRecipe,  (req, res) => {
    const newRecipe = {};
    newRecipe.id = nextId;

    recipes.push(newRecipe)

    res.status(201).json(newRecipe)
    nextId++;

    try {
        const newRecipe = {};
        newRecipe.id = nextId;

        recipes.push(newRecipe)

        res.status(201).json(newRecipe)
        nextId++;
    } catch (error) {
        next(error)
    }

})

router.patch("/:id", (req, res) => {
    const id = Number(req.params.id) 

    for(let i = 0; i < recipes.length; i++){
        if(recipes[i].id === id){
            Object.assign(recipes[i], req.body)
            console.log(req.body)
            return res.status(200).send(recipes[i])
        
        }
    }
    return res.sendStatus(404)

    try {
        const id = Number(req.params.id) 

        for(let i = 0; i < recipes.length; i++){
            if(recipes[i].id === id){
                Object.assign(recipes[i], req.body)
                console.log(req.body)
                return res.status(200).send(recipes[i])
            }
        }
        return res.sendStatus(404)
    } catch (error) {
        next(error)
    }
})

router.delete("/:id", (req, res) => {


    try {
        const id = Number(req.params.id)

        const freshRecipeList = recipes.find((recipe) => recipe.id === id);

        if(!freshRecipeList){
            return res.sendStatus(404)
        }else{
            recipes.splice(recipes.indexOf(freshRecipeList), 1)
            return res.send(204)
        }
    } catch (error) {
        next(error)
    }
})



module.exports = router;