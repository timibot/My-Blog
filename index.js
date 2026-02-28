import express from "express";
import bodyParser from "body-parser";

const app = express();
const Port = 3000;
let blogPosts = [];

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("blog.ejs");
});
app.get("/create-post", (req, res) => {
  res.render("blog.ejs", { blogPosts: blogPosts }); 
});

app.post("/publish", (req, res) => {
  const title = req.body.title;
  const content = req.body.content;
  blogPosts.push({ title, content });
  res.redirect("/create-post");
});

app.post('/delete/:id', (req, res) => {
  const postId = req.params.id;
  
  if (postId >= 0 && postId < blogPosts.length) {
    blogPosts.splice(postId, 1);
  }
  
  res.redirect('/create-post');
});

app.get('/edit/:id', (req, res) => {
  const postId = req.params.id;
  const postToEdit = blogPosts[postId];
  
  if (postToEdit) {
    res.render('edit.ejs', { post: postToEdit, id: postId });
  } else {
    res.redirect('/create-post');
  }
});
app.get('/post/:id', (req, res) => {
  const postId = req.params.id;
  const postToEdit = blogPosts[postId];
  
  if (postToEdit) {
    res.render('edit.ejs', { post: postToEdit, id: postId });
  } else {
    res.redirect('/create-post');
  }
});

app.post('/edit/:id', (req, res) => {
  const postId = req.params.id;
  const updatedTitle = req.body.title;
  const updatedContent = req.body.content;
  
  if (postId >= 0 && postId < blogPosts.length) {
    blogPosts[postId].title = updatedTitle;
    blogPosts[postId].content = updatedContent;
  }
  
  res.redirect('/create-post');
});

app.listen(Port, () => {
  console.log(`Server is running on http://localhost:${Port}`);
});