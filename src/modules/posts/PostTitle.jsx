import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import styled, { css } from "styled-components";

const PostTitleStyles = styled.h3`
  font-weight: 600;
  /* line-height: 1.5; */
  letter-spacing: 0.25px;
  a {
    display: block;
  }
  ${(props) =>
    props.$size === "normal" &&
    css`
      font-size: 1.8rem;
      @media screen and (max-width: 1023.98px) {
        font-size: 1.4rem;
      }
    `};
  ${(props) =>
    props.$size === "big" &&
    css`
      font-size: 2.2rem;
      @media screen and (max-width: 1023.98px) {
        font-size: 1.6rem;
      }
    `};
`;
const PostTitle = ({
  children,
  className = "",
  size = "normal",
  to = "",
  id = "",
}) => {
  return (
    <PostTitleStyles $size={size} className={`post-title ${className}`}>
      <Link to={`/${to}-${id}`}>{children}</Link>
    </PostTitleStyles>
  );
};
PostTitle.propTypes = {
  children: PropTypes.string,
  className: PropTypes.string,
  to: PropTypes.string,
  id: PropTypes.string.isRequired,
  size: PropTypes.oneOf(["normal", "big"]),
};
export default PostTitle;
