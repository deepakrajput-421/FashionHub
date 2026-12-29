const express = require("express");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");

dotenv.config();

const Mongoose = require("./connection/connection");
const router = require("./Router/Router");

const app = express();

app.use(cors({
    origin: [
        "http://localhost:3000",
        "https://fashion-hub-six-sable.vercel.app"
    ],
    credentials: true
}));

app.use(cookieParser());

app.use(
    "/uploads",
    express.static("uploads", {
        maxAge: "7d",
        etag: true,
        lastModified: true
    })
);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "FashionHub server is running"
    });
});

app.use(router);

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});
