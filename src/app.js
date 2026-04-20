require("dotenv").config();

const express = require("express");
const routes = require("./routes");
const path = require("path");
const cookieParser = require("cookie-parser");
const config = require("./config");

const port = config.PORT || 3000;
const app = express();

app.use(cookieParser());
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.use("/api", routes);

// SPA fallback
app.get("*", (req, res) => {
	res.sendFile(path.join(__dirname, "../src/public/index.html"));
});

app.listen(port, "0.0.0.0", () => {
	console.log(`Server running on port ${port}`);
});