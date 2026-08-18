import express from 'express';
import posts from './data/posts.js';

const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('index', { posts: posts });
});

app.get('/posts/new', (req, res) => {
  res.render('new');
});

app.post('/posts', (req, res) => {
  const newPost = {
    id: Date.now(),
    title: req.body.title,
    content: req.body.content
  };
  posts.push(newPost);
  res.redirect('/');
});

app.post('/posts/:id/delete', (req, res) => {
  const postId = req.params.id;
  const index = posts.findIndex(post => post.id == postId);
  if (index !== -1) {
    posts.splice(index, 1);
  }
  res.redirect('/');
});

app.get('/posts/:id/edit', (req, res) => {
  const postId = req.params.id;
  const post = posts.find(post => post.id == postId);
  res.render('edit', { post: post });
});

app.post('/posts/:id/edit', (req, res) => {
  const postId = req.params.id;
  const post = posts.find(post => post.id == postId);
  post.title = req.body.title;
  post.content = req.body.content;
  res.redirect('/');
});

if (import.meta.url === `file://${process.argv[1]}`) {
  app.listen(port, () => console.log(`Server running on port ${port}`));
}

export default app;