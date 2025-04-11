import { Link } from "react-router-dom";

const SinglePost = ({ post }) => {
  return (
    <article className="post">
      <Link to={`/post/${post.id}`} className="link-post">
        <h2 className="post-title">{post.title}</h2>
        <p className="post-time">{post.datetime}</p>
      </Link>
      <p className="post-body">{post.body.length < 25 ? post.body : post.body.slice(0, 26) + "..."}</p>
    </article>
  );
};

export default SinglePost;
