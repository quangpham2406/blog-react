import PropTypes from "prop-types";
import styled from "styled-components";
import { LoadingSpinner } from "../loading";
import { NavLink } from "react-router-dom";

const ButtonStyle = styled.button`
  font-size: 1.6rem;
  padding: 0 4.5rem;
  background: ${(props) => props.theme[props.$buttonType]};
  box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25);
  color: white;
  border-radius: 2rem;
  cursor: pointer;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 0.1rem;
  transition: transform 80ms ease-in;
  border: 0.2rem solid #eee;
  height: ${(props) => props.$height || "5.5rem"};
  width: ${(props) => props.$width || "100%"};
  display: block;
  margin: 0 auto 0;
  &:active {
    opacity: 0.8;
  }
  &:hover {
    transform: scale(0.95);
  }

  &:focus {
    outline: none;
  }
  &:disabled {
    transform: scale(1);
    opacity: 0.85;
    cursor: not-allowed;
  }
`;
const Button = ({
  type = "button",
  children,
  buttonType = "primaryColor",
  onClick = () => {},
  width,
  height,
  isLoading,
  to,
  ...props
}) => {
  const child = isLoading ? <LoadingSpinner></LoadingSpinner> : children;
  if (to !== "" && typeof to === "string") {
    return (
      <NavLink to={to}>
        <ButtonStyle
          type={type}
          $buttonType={buttonType}
          $width={width}
          $height={height}
          {...props}
        >
          {child}
        </ButtonStyle>
      </NavLink>
    );
  }
  return (
    <ButtonStyle
      type={type}
      $buttonType={buttonType}
      $width={width}
      $height={height}
      onClick={onClick}
      {...props}
    >
      {child}
    </ButtonStyle>
  );
};

Button.propTypes = {
  children: PropTypes.node.isRequired,
  buttonType: PropTypes.string,
  type: PropTypes.oneOf(["submit", "button"]).isRequired,
  width: PropTypes.string,
  height: PropTypes.string,
  onClick: PropTypes.func,
  isLoading: PropTypes.bool,
  to: PropTypes.string,
};

export default Button;
