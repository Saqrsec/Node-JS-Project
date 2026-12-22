const express = require("express");

const app = express();
// to be able to access body params
app.use(express.json());

// Mongo DB Connection & Condiguration

const mongoose = require("mongoose");
mongoose
  .connect("mongodb+srv://vroot:MsDaGLsZ2DY2BpAQ@cluster0.q6zffhe.mongodb.net/")
  .then(() => {
    console.log("Mongo DB connected successfully");
    // Turning on the server to listen on port 80
    app.listen(80, (req, res) => {
      console.log("Server is running on port 80");
    });
  })

  .catch((err) => {
    console.log("Mongo DB connection failed", err);
  });
// الوسيط بين السيرفر وقاعدة البيانات
const Article = require("./models/Article");

// Controllers / routes / endpoints creation
app.get("/", (req, res) => {
  res.send("Hello in node js project!");
});
app.get("/hello", (req, res) => {
  res.send("Hello!");
});
app.get("/numbers", (req, res) => {
  let numbers = "";
  for (let i = 0; i < 100; i++) {
    // some heavy computation
    numbers += i + "-";
  }

  // res.send(`the numbers are: ${numbers}`);
  res.render("numbers.ejs", {
    numbers: numbers,
    name: "Ibrahim",
  });
});
app.get("/test", (req, res) => {
  res.send("you visited test!");
});
app.post("/addComment", (req, res) => {
  res.send("post request on add comment");
});

app.delete("/testDelete", (req, res) => {
  res.send("delete request on testDelete");
});
//path parameters example
app.get("/findSummation/:number1/:number2", (req, res) => {
  // res.send("find summation");
  // console.log(req.params)
  const num1 = req.params.number1;
  const num2 = req.params.number2;
  // res.send(`the numbers are ${num1} / ${num2}`);
  const total = Number(num1) + Number(num2);
  res.send(`the total is ${total}`);
});

// Body params example
app.get("/sayHello", (req, res) => {
  const object = req.body;
  // console.log(object);
  // res.send(`Hello ${object.name} `);
  res.json({
    message: `Hello ${object.name}`,
    language: "Node JS",
  });
});

// Query params example
app.get("/sayHelloQuery", (req, res) => {
  const object = req.query;
  console.log(object);
  res.send(`Age is ${object.age} `);
});

// Articles Endpoints
// Add new article(CREATE operation)
app.post("/articles", async (req, res) => {
  const newArticle = new Article();
  const artTitle = req.body.articleTitle;
  const artBody = req.body.articleBody;
  newArticle.title = artTitle;
  newArticle.body = artBody;
  newArticle.numberOfLikes = 0;
  await newArticle.save();

  res.json({newArticle});
});

//Read all articles (READ operation)
app.get("/articles", async (req, res) => {
  const articles = await Article.find();
  res.json({ articles });
});

//read specific article by id (READ operation)
app.get("/articles/:articleId", async (req, res) => {
  const article = await Article.findById(req.params.articleId);
  res.json({ article });
});


// delete specific article by id (DELETE operation)
app.delete("/articles/:articleId", async (req, res) => {
  const article = await Article.findByIdAndDelete(req.params.articleId);
  res.json({ article });
});

// update specific article by id (UPDATE operation)
app.put("/articles/:articleId", async (req, res) => {
  const article = await Article.findByIdAndUpdate(req.params.articleId, req.body, { new: true });
  res.json({ article });
});


app.get("/showArticles", async (req, res) => {
  const articles = await Article.find();
  res.render("articles.ejs",{
    allArticles: articles
  });
});
