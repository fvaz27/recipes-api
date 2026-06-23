let recipes = [
  { id: 1, title: "Spaghetti Carbonara", cuisine: "Italian", minutes: 25, servings: 4, vegetarian: false },
  { id: 2, title: "Chana Masala", cuisine: "Indian", minutes: 35, servings: 4, vegetarian: true },
  { id: 3, title: "Fish Tacos", cuisine: "Mexican", minutes: 20, servings: 3, vegetarian: false },
  { id: 4, title: "Margherita Pizza", cuisine: "Italian", minutes: 40, servings: 2, vegetarian: true },
  { id: 5, title: "Pad Thai", cuisine: "Thai", minutes: 30, servings: 2, vegetarian: false },
];

let nextId = 6;

const express = require("express");
const app = express();
app.use(express.json());


app.get("/api/recipes", (req, res) =>{
    return res.json(recipes)
})

app.get("/api/recipes/:id", (req, res) =>{
    const id = Number(req.params.id);
    
    const newRecipe = recipes.find((recipe) => recipe.id === id)

   if(!newRecipe){
    res.sendStatus(404)
   }else{
    res.json(newRecipe)
   }
    
})

app.post("/api/recipes", (req, res) => {
    const newRecipe = {};
    newRecipe.id = nextId;

    recipes.push(newRecipe)

    res.status(201).json(newRecipe)
    nextId++;

})

app.patch("/api/recipes/:id", (req, res) => {
    const id = Number(req.params.id) 

    for(let i = 0; i < recipes.length; i++){
        if(recipes[i].id === id){
            Object.assign(recipes[i], req.body)
            console.log(req.body)
            return res.status(200).send(recipes[i])
        
        }
    }
    return res.sendStatus(404)
})

app.delete("/api/recipes/:id", (req, res) => {
    const id = Number(req.params.id)

    const freshRecipeList = recipes.find((recipe) => recipe.id === id);

    if(!freshRecipeList){
        return res.sendStatus(404)
    }else{
        recipes.splice(recipes.indexOf(freshRecipeList), 1)
        return res.send(204)
    }
})


app.listen(9999, () => console.log("Server runnign on port 9999"))

