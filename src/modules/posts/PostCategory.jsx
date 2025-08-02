import { Link } from "react-router-dom";
import styled, { css } from "styled-components";
import PropTypes from "prop-types";
const PostCategoryStyles = styled.div`
  display: inline-block;
  padding: 0.4rem 1rem;
  border-radius: 10px;
  color: ${(props) => props.theme.gray6B};
  font-size: 1.4rem;
  font-weight: 600;
  white-space: nowrap;
  a {
    display: block;
  }
  a::first-letter {
    text-transform: uppercase;
  }
  ${(props) =>
    props.$type === "primary" &&
    css`
      background-color: ${(props) => props.theme.grayF3};
    `};
  ${(props) =>
    props.$type === "secondary" &&
    css`
      background-color: white;
    `};
`;
const PostCategory = ({
  children = "",
  type = "primary",
  className = "",
  to = "",
}) => {
  return (
    <PostCategoryStyles $type={type} className={`post-category ${className}`}>
      <Link to={`/category/${to}`}>{children}</Link>
    </PostCategoryStyles>
  );
};

PostCategory.propTypes = {
  children: PropTypes.string,
  type: PropTypes.oneOf(["primary", "secondary"]),
  className: PropTypes.string,
  to: PropTypes.string,
};

export default PostCategory;
