import { useParams } from "react-router-dom";

const ViewPost = ({ posts, hundleDelete }) => {
  const { id } = useParams();

  const findPost = posts.find((post) => parseInt(post.id) === parseInt(id));

  return (
    <main>
      <article className="post">
        {!findPost ? (
          <h2>Sorry we couldn't find the post :(</h2>
        ) : (
          <>
            <h2 className="post-title">{findPost.title}</h2>
            <p className="post-time">{findPost.datetime}</p>
            <p className="post-body">{findPost.body}</p>
          </>
        )}

        <button type="button" className="delete-post" onClick={() => hundleDelete(findPost.id)}>
          Delete Post
        </button>
      </article>
    </main>
  );
};

export default ViewPost;
