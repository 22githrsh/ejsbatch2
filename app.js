const express = require("express")

const app = express()

app.set("view engine", "ejs")

app.get("/about",(req, res)=>{
   res.render("about")
})

app.get("/",(req, res)=>{
      res.render("home")
})

app.get("/dashboard",(req,res)=>{

      
      res.render("dashboard")
})

app.listen(3000,()=>{
    console.log("this is running on 3000");
    
})