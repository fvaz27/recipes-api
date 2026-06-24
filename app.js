const apiRouter = require("./api")
const express = require("express");
const app = express();

const morgan = require("morgan")
const cors = require("cors")


// function logRequests(req, res, next){
//     console.log(req.method, req.originalUrl, "A request has been made")

//     next();
// }

// app.use((req, res, next)=> {
//     res.header("Access-Control-Allow-Origin", "*");
//     next();
// });





app.use(express.json());
// app.use(logRequests);
app.use("/api", apiRouter)
app.use(morgan("dev"))
app.use(cors())





function exampleErrorHandler(err, req, res, next) {
  console.error(err);
  res.sendStatus(500);
}
app.use(exampleErrorHandler);


app.listen(9999, () => console.log("Server runnign on port 9999"))

