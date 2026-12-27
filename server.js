const express = require("express");
const path = require("node:path");

const app = express();

app.use("/chatbot", express.static(path.join(__dirname, "public", "chatbot")));
app.use(express.static(path.join(__dirname, "public")));

module.exports = app;
