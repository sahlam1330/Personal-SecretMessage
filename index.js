//To see how the final website should work, run "node solution.js".
//Make sure you have installed all the dependencies with "npm i".
//The password is ILoveProgramming
import express from "express";
//import bodyParser from "body-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";
const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;
//create a access variable boolen 
var userIsAuthorized = false; 

app.use(express.urlencoded({ extended: true }));

//create a function with an if statement for password
function enterSecretPassword (req, res, next) {
  const password = req.body ["password"];
  if (password === "ILoveProgramming") {
    userIsAuthorized = true;
  }
  next();
}

app.use(enterSecretPassword);

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
}); 

/*create if statement that brings back 
user to page if password isn't correct*/
app.post("/check", (req, res) => {
   if (userIsAuthorized){
    res.sendFile(__dirname + "/public/secret.html");
   } else {
    res.redirect("/");
   }
})


app.listen(port, () =>{
    console.log(`Listening on port ${port}`)
})