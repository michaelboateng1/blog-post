import { useState, useEffect } from "react";
import { postsData } from "./db/db";
import { Route, Switch, useHistory } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Post from "./pages/Post";
import ViewPost from "./pages/ViewPost";
import NotFound from "./pages/NotFound";

// Components;
import Header from "./components/Header";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

const App = () => {
  const history = useHistory();
  const [posts, setPosts] = useState(postsData);
  const [postTitle, setPostTitle] = useState("");
  const [postContent, setPostContent] = useState("");
  const [search, setSearch] = useState("");

  const hundleDelete = (id) => {
    const findPost = postsData.filter((post) => parseInt(post.id) !== parseInt(id));
    setPosts(findPost);
    history.push("/");
  };

  const hundleSubmit = (e) => {
    e.preventDefault();
    const id = posts[posts.length - 1].id + 1;
    const constructPost = { id: id ? id : 1, title: postTitle, body: postContent, datetime: `${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}` };
    const newPosts = [...posts, constructPost];
    setPostTitle("");
    setPostContent("");
    setPosts(newPosts);
    history.push("/");
  };

  useEffect(() => {
    if (search) {
      const results = postsData.filter((post) => post.title.toLowerCase().includes(search.toLowerCase()));
      if (results.length) {
        setPosts(results);
        return;
      }
      setPosts([{ title: "Not found", body: "", datetime: "" }]);
      return;
    }
    setPosts(postsData);
  }, [search]);

  return (
    <div className="wrapper">
      <Header />
      <NavBar search={search} setSearch={setSearch} />
      <Switch>
        <Route exact path="/">
          <Home posts={posts} />
        </Route>
        <Route exact path="/post">
          <Post postTitle={postTitle} setPostTitle={setPostTitle} postContent={postContent} setPostContent={setPostContent} hundleSubmit={hundleSubmit} />
        </Route>
        <Route path="/about">
          <About />
        </Route>
        <Route path="/post/:id">
          <ViewPost posts={posts} hundleDelete={hundleDelete} />
        </Route>
        <Route path="*" component={NotFound} />
      </Switch>
      <Footer />
    </div>
  );
};

export default App;
