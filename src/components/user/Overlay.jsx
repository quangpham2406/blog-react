import PropTypes from "prop-types";
import { Button } from "../button";
import styled from "styled-components";

const OverlayStyles = styled.div`
  color: white;
  text-align: center;
  height: 100%;
  h2 {
    font-size: 3.2rem;
  }
  p {
    font-weight: normal;
    margin: 3rem 0;
  }
`;
const Overlay = ({ toggle }) => {
  return (
    <OverlayStyles>
      <h2>{toggle ? "Hello, Friend!" : "Welcome Back!"}</h2>
      <p>
        {toggle
          ? "Enter your personal details and start journey with us"
          : "To keep connected with us please login with your personal info"}
      </p>
      <Button id="button" buttonType="transparent" width="18rem" type="button">
        {toggle ? "Sign Up" : "Sign In"}
      </Button>
    </OverlayStyles>
  );
};
Overlay.propTypes = {
  toggle: PropTypes.bool,
};

export default Overlay;
