
require('@dotenvx/dotenvx').config()

console.log("Chai aur Code");

const express = require("express");
const app = express();
// const port = 5000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/twitter",(req, res)=>{
    res.send("Amit")
})

app.get("/login", (req, res)=>{
    res.send("<h1> Please Login at Chai aur code</h1>")
})

app.listen(process.env.PORT, () => {
//   console.log(`Example app listening on port ${port}`);
  console.log(`Example app running on port ${process.env.PORT}`);
});
