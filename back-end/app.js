const express = require("express");
const router = require("./routes/crudRoutes");
const infoLogger = require("./middlewares/infoLogger");
const cors = require("cors")
const app = express();

app.use(cors({
    origin : "http://localhost:5173"
}))
app.use(express.json());

app.use('/workerList' , infoLogger, router)

module.exports = app;