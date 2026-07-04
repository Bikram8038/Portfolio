const express=require("express");
const app=express();
const port=3000;
const path = require("path");
const ejsMate = require("ejs-mate");

app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname,"/public")));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended : true}));

app.listen(port,()=>{
    console.log(`Server is listening on port ${port}`);
});
//---------------------------------------------------------------
app.use((req,res,next)=>{
    console.log("Request received");
    next();
});

//-----------------------------------------------------------------
app.get("/",(req,res)=>{
    res.send("Hello i am root");
});
app.get("/home",(req,res)=>{
    // res.send("ok");
    res.render("includes/home.ejs");
})





//----- add search query-------
app.get("/search",(req,res)=>{
    let {q}=req.query;
    console.log(q);
    if(!q){
        res.send(`<h1>Nothing search</h1>`);
    }
    let text=`<h1>Search result is = ${q}</h1>`
    res.send(text);
})

//---------------------------------------------------------------------
app.use((req, res) => {
  res.status(404).send("Path not found");
});