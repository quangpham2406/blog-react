import styled from "styled-components";
import PropTypes from "prop-types";
const HeadingStyles = styled.h2`
  font-size: 2.8rem;
  position: relative;
  margin-bottom: 3rem;
  font-weight: 600;
  color: ${(props) => props.theme.tertiary};
  &::after {
    content: "";
    position: absolute;
    top: 0px;
    left: 0;
    width: 50px;
    height: 4px;
    background-color: ${(props) => props.theme.accent};
    border-radius: 6px;
    transform: translateY(-200%);
  }

  @media screen and (max-width: 1023.98px) {
    font-size: 2.2rem;
    margin-bottom: 2rem;
  }
`;
const Heading = ({ className = "", children }) => {
  return <HeadingStyles className={className}>{children}</HeadingStyles>;
};
Heading.propTypes = {
  className: PropTypes.string,
  children: PropTypes.string,
};
export default Heading;
