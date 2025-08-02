import { Link } from "react-router-dom";
import styled from "styled-components";
import PropTypes from "prop-types";
const PostMetaStyles = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  font-weight: 600;
  color: inherit;
  .post {
    &-time {
    }
    &-dot {
      display: inline-block;
      width: 4px;
      height: 4px;
      background-color: currentColor;
      border-radius: 100rem;
    }
    &-author {
    }
  }
`;
const PostMeta = ({
  date = "November",
  authorName = "Quang",
  className = "",
  to = "",
}) => {
  return (
    <PostMetaStyles className={`post-meta ${className}`}>
      <span className="post-time">{date}</span>
      <span className="post-dot"></span>
      <Link to={`/author/${to}`}>
        <span className="post-author">{authorName}</span>
      </Link>
    </PostMetaStyles>
  );
};
PostMeta.propTypes = {
  date: PropTypes.string,
  authorName: PropTypes.string,
  className: PropTypes.string,
  to: PropTypes.string,
};
export default PostMeta;
