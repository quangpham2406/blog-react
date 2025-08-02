import styled from "styled-components";
import Layout from "../components/layout/Layout";
import PostImage from "../modules/posts/PostImage";
import PostCategory from "../modules/posts/PostCategory";
import PostMeta from "../modules/posts/PostMeta";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/firebase-config";
import NotFoundPage from "./NotFoundPage";
import { month } from "../utils/constants";
import parse from "html-react-parser";
import PostRelated from "../modules/posts/PostRelated";
const PostDetailsPageStyles = styled.div`
  padding-bottom: 10rem;
  .post {
    &-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 4rem;
      margin: 4rem 0;
    }
    &-feature {
      width: 100%;
      max-width: 64rem;
      height: 46.6rem;
      border-radius: 2rem;
    }
    &-heading {
      font-weight: bold;
      font-size: 3.6rem;
      margin-bottom: 1.6rem;
    }
    &-info {
      flex: 1;
    }
    &-content {
      max-width: 70rem;
      margin: 8rem auto;
      h2 {
        font-size: 3rem;
        font-weight: bold;
      }
    }
  }
  .author {
    margin-top: 4rem;
    margin-bottom: 8rem;
    display: flex;
    border-radius: 2rem;
    background-color: ${(props) => props.theme.grayF3};
    &-image {
      width: 20rem;
      height: 20rem;
      flex-shrink: 0;
      border-radius: inherit;
    }
    &-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: inherit;
    }
    &-content {
      flex: 1;
      padding: 2rem;
    }
    &-name {
      font-weight: bold;
      margin-bottom: 1rem;
      font-size: 2rem;
    }
    &-desc {
      font-size: 1.4rem;
      line-height: 2;
    }
  }
  /* @media screen and (max-width: 1023.98px) {
    padding-bottom: 4rem;
    .post {
      &-header {
        flex-direction: column;
      }
      &-feature {
        height: auto;
      }
      &-heading {
        font-size: 2.6rem;
      }
      &-content {
        margin: 4rem 0;
      }
    }
    .author {
      flex-direction: column;
      &-image {
        width: 100%;
        height: auto;
      }
    }
  } */
`;

function getLastName(fullName) {
  if (!fullName) return "";
  const nameArray = fullName.split(" ");
  return nameArray[nameArray.length - 1] || "";
}

const PostDetailsPage = () => {
  const { slug } = useParams();
  const postId = /[\w]+$/.exec(slug)[0];
  const [post, setPost] = useState({});
  const [user, setUser] = useState({});
  useEffect(() => {
    async function fetchData() {
      const singleRef = doc(db, "posts", postId);
      onSnapshot(
        singleRef,
        (snapshot) => {
          setPost({ ...snapshot.data() });
          const sigleRef = doc(db, "users", snapshot.data().user.uid);
          onSnapshot(sigleRef, (snapshot) => {
            setUser({ ...snapshot.data() });
          });
        },
        (error) => console.error(error)
      );
    }
    fetchData();
  }, [postId]);

  if (!postId || Object.values(post).length <= 0) return <NotFoundPage />;
  return (
    <PostDetailsPageStyles>
      <Layout>
        <div className="container">
          <div className="post-header">
            <PostImage
              url={post.image_url}
              className="post-feature"
            ></PostImage>
            <div className="post-info">
              <div>
                {post.categories.length > 0 &&
                  post.categories.map((cate, index) => (
                    <PostCategory key={index} className="mb-6 mr-3">
                      {cate.name}
                    </PostCategory>
                  ))}
              </div>
              <h1 className="post-heading">{post.title}</h1>
              <PostMeta
                date={month[new Date(post.createdAt.seconds * 1000).getMonth()]}
                authorName={getLastName(post.user.fullname)}
              ></PostMeta>
            </div>
          </div>
          <div className="post-content">
            <div className="entry-content">{parse(post?.content || "")}</div>
            <div className="author">
              <div className="author-image">
                <img
                  src={user?.avatar || "../../avatar.png"}
                  alt="avatar_user"
                />
              </div>
              <div className="author-content">
                <h3 className="author-name">{getLastName(user.fullname)}</h3>
                <p className="author-desc">
                  {user?.description || "Description has not been updated"}
                </p>
              </div>
            </div>
          </div>
          <PostRelated></PostRelated>
        </div>
      </Layout>
    </PostDetailsPageStyles>
  );
};

export default PostDetailsPage;
