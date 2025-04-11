import SinglePost from "../components/SinglePost";

const Home = ({ posts }) => {
  return (
    <main>
      {posts.map((post) => (
        <SinglePost key={post.id} post={post} />
      ))}
    </main>
  );
};

export default Home;
