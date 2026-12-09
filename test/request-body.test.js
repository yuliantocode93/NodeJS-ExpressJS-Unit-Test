import express from "express";
import request from "supertest";
import fileUpload from "express-fileupload";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(fileUpload());

app.post("/json", (req, res) => {
  const name = req.body.name;
  res.json({
    hello: `Hello ${name}`,
  });
});

app.post("/form", (req, res) => {
  const name = req.body.name;
  res.json({
    hello: `Hello ${name}`,
  });
});

app.post("/file", (req, res) => {
  const name = req.body.name;
  const article = req.files.article;
  res.send(`Hello ${name}, you uploaded ${article.name}`);
});

test("Test Request File Upload", async () => {
  const response = await request(app)
    .post("/file")
    .set("Content-Type", "multipart/form-data")
    .field("name", "Yuli")
    .attach("article", __dirname + "/static/contoh.txt");

  expect(response.text).toBe("Hello Yuli, you uploaded contoh.txt");
});

test("test request JSON", async () => {
  const response = await request(app)
    .post("/json")
    .set("Content-Type", "application/json")
    .send({ name: "World" });
  expect(response.body).toEqual({
    hello: `Hello World`,
  });
});

test("test request Form", async () => {
  const response = await request(app)
    .post("/form")
    .set("Content-Type", "application/x-www-form-urlencoded")
    .send("name=World");
  expect(response.body).toEqual({
    hello: `Hello World`,
  });
});
