const Post = (props) => {
  const { postTitle, setPostTitle, postContent, setPostContent, hundleSubmit } = props;
  const disableBtn = Boolean(postTitle) && Boolean(postContent);
  return (
    <main>
      <form className="post-form" onSubmit={hundleSubmit}>
        <h2>New Post</h2>
        <div className="input-container">
          <input type="text" placeholder="Enter post title here..." value={postTitle} onChange={(e) => setPostTitle(e.target.value)} />
        </div>
        <div className="input-container">
          <textarea placeholder="Enter post body here..." value={postContent} onChange={(e) => setPostContent(e.target.value)}></textarea>
        </div>
        <button className="new-post-btn" type="submit" disabled={!disableBtn}>
          Post
        </button>
      </form>
    </main>
  );
};

export default Post;
