const app = require("./app");
const connectDB = require("./config/db");
const port = 6969;

connectDB()

app.listen(port, () => {
    console.log("server started at http://localhost:6969");
});

