const express = require("express");
const app = express();

const PORT = 3000;

// connecting MongoDb //
let mongoURL = "mongodb://localhost:27017/student_crud";
const {connectMongoDb} = require("./Connection");
connectMongoDb(mongoURL).then(()=>console.log("MongoDb Connected"));

// middleWare //
app.use(express.urlencoded({extended:true}));

// routes //
app.use("/", require("./routes"));

app.listen(PORT, ()=>console.log("Server Started"));