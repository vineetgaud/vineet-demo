const express = require("express");
const app = express();
const port = 8080;
app.use(express.urlencoded({extends :true}));

app.get("/register", (req , res)=>{
    let {user, password} = req.query;
     res.send(`Standard Get responce. welcome ${user}!`);
});
app.post("/register", (req , res)=>{
      let {user, password} = req.body;
    res.send(`Standard post responce. welcome ${user}!`);
});


app.listen(port , ()=>{
    console.log(`listening to port ${port}`);
}); 