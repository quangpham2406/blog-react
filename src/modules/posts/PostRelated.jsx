import Heading from "../../components/layout/Heading";
import PostItem from "./PostItem";

const PostRelated = () => {
  return (
    <>
      <div className="post-related">
        <Heading>Similar Posts</Heading>
        <div className="grid-layout grid-layout--primary">
          <PostItem></PostItem>
        </div>
      </div>
    </>
  );
};

export default PostRelated;
