const express = require("express");
const Datastore = require("nedb");
const app = express();
const database = new Datastore("database.db");
database.loadDatabase();
app.listen(3000, () => console.log("listening at 3000"));
app.use(express.static("public"));
app.use(express.json({ limit: "1mb" }));

app.get("/api", (request, response) => {
  database.find({}, (err, data) => {
    if (err) {
      console.log(err);
      response.end();
      return;
    }
    response.json(data);
  });
});

app.post("/api", (request, response) => {
  const data = request.body;
  data.timestamp = Date.now();
  database.insert(data);

  response.json(data);
});
