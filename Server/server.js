require("dotenv").config();

const express = require("express");
const cors = require("cors");
const credentials = require("./middleware/credentials");
const corsOptions = require("./config/corsOptions");
const cookieParser = require('cookie-parser');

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
app.use("/fs-playground/my-to-do-lists", require("./routes/toDoListsRoutes"));

app.listen(PORT, () => {
    console.log(`Listening to PORT ${PORT}`);
})