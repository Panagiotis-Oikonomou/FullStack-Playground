require("dotenv").config();

const express = require("express");
const cors = require("cors");
const credentials = require("./middleware/credentials");
const corsOptions = require("./config/corsOptions");
const cookieParser = require('cookie-parser');
const verifyJWT = require("./middleware/verifyJWT");
const db = require("./config/db");

const app = express();
const PORT = process.env.PORT || 3500;

app.use(express.json());
app.use(cookieParser());
app.use(credentials);
app.use(cors(corsOptions));

app.use("/fs-playground/public", require("./routes/registerLogInOutRoute"));
app.use("/fs-playground/refresh", require("./routes/refresh"));
app.use("/fs-playground/validate", require("./routes/dataValidationRoute"));
app.use("/fs-playground/secret-santa", require("./routes/secreSantaRoute"));

app.get("/fs-playground/users",verifyJWT,  async (req, res) => {
    try {
        const [row] = await db.execute("SELECT * FROM users");
        return res.status(200).json(row)
    } catch (error) {
        console.log(error);
    }
})

app.listen(PORT, () => {
    console.log(`Listening to PORT ${PORT}`);
})