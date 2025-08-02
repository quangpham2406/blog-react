import styled from "styled-components";
import PostCategory from "./PostCategory";
import PostTitle from "./PostTitle";
import PostMeta from "./PostMeta";
import PostImage from "./PostImage";
import PropTypes from "prop-types";
import slugify from "slugify";
import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase/firebase-config";

const PostFeatureItemStyles = styled.div`
  width: 100%;
  border-radius: 1.6rem;
  position: relative;
  height: 169px;
  h3,
  span:not(.post-category) {
    text-shadow: 1px 1px #000;
  }
  .post {
    &-image {
      width: 100%;
      height: 100%;
      border-radius: 1.6rem;
      box-shadow: 1px 1px 6px 4px #6e6767;
    }
    &-overlay {
      position: absolute;
      inset: 0;
      border-radius: 1.6rem;
      background: linear-gradient(
        179.77deg,
        #6b6b6b 36.45%,
        rgba(163, 163, 163, 0.622265) 63.98%,
        rgba(255, 255, 255, 0) 99.8%
      );
      mix-blend-mode: multiply;
      opacity: 0.6;
    }
    &-content {
      position: absolute;
      inset: 0;
      z-index: 10;
      padding: 2rem;
      color: white;
    }
    &-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.6rem;
    }
  }

  @media screen and (min-width: 1024px) {
    height: 272px;
  }
`;
function getLastName(name) {
  if (!name) return "";
  const length = name.split(" ").length;
  return name.split(" ")[length - 1] || "";
}
const month = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const PostFeatureItem = ({ data }) => {
  const monthNumber = new Date(data.createdAt.toDate()).getMonth();
  const [user, setUser] = useState({});
  useEffect(() => {
    const sigleRef = doc(db, "users", data.user.uid);
    onSnapshot(sigleRef, (snapshot) => {
      setUser({ ...snapshot.data() });
    });
  }, [data]);
  if (!data) return null;
  return (
    <PostFeatureItemStyles>
      <PostImage url={data.image_url} alt="unsplash"></PostImage>
      <div className="post-overlay"></div>
      <div className="post-content">
        <div className="post-top">
          <div className="category">
            <PostCategory to={data.categories[0].slug}>
              {data.categories[0].name}
            </PostCategory>
          </div>
          <PostMeta
            date={month[monthNumber]}
            to={slugify(user?.fullname || "", { lower: true, trim: true })}
            authorName={getLastName(user?.fullname)}
          ></PostMeta>
        </div>
        <PostTitle to={data.slug} id={data.id}>
          {data.title}
        </PostTitle>
      </div>
    </PostFeatureItemStyles>
  );
};
PostFeatureItem.propTypes = {
  image_url: PropTypes.string,
  title: PropTypes.string,
  categoriesId: PropTypes.array,
  data: PropTypes.object,
};
export default PostFeatureItem;
