require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");
const app = express();

app.use(express.json());
mongoose.connect("mongodb+srv://sankalp:admin@cluster0.kkd1syq.mongodb.net/?appName=Cluster0")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/products", productRoutes);
app.get("/", (req, res) => {
    res.send("Store Backend Running");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});