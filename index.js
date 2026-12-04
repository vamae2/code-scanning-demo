const express = require("express");
const app = express();

const site = await Bun.file("./index.html").text();

const escapeHtml = require("escape-html");

app.get("/", async (req, res) => {
    let name = escapeHtml(String(req.query.name ?? ""));
    let greet = site.replace("%%_USER_NAME%%", () => name);
    res.send(greet);
});

app.listen(8080, () => {
  console.log("The webpage is live on http://localhost:8080 :)");
});
