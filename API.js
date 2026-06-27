const express = require("express");
const cors = require("cors");
 
const app = express();
app.use(cors());
 
const myProfile = {
    nickname: "RUJ",
    age: 17
};
 
app.get("/profile", (req, res) => {
    res.json(myProfile);
});
 
app.listen(3000, () => {
    console.log("Server starts successfully");
});