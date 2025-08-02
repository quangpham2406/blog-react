import styled from "styled-components";
import PropTypes from "prop-types";

const SpinnerStyles = styled.div`
  width: ${(props) => props.$size};
  height: ${(props) => props.$size};
  border: ${(props) => props.$borderSize} solid white;
  border-top: ${(props) => props.$borderSize} solid transparent;
  border-bottom: ${(props) => props.$borderSize} solid transparent;
  border-radius: 100rem;
  margin: 0 auto;
  animation: spinner 1s linear infinite;
  @keyframes spinner {
    100% {
      transform: rotate(360deg);
    }
  }
`;
const LoadingSpinner = ({ size = "3rem", borderSize = "0.4rem" }) => {
  return <SpinnerStyles $size={size} $borderSize={borderSize}></SpinnerStyles>;
};
LoadingSpinner.propTypes = {
  size: PropTypes.string,
  borderSize: PropTypes.string,
};

export default LoadingSpinner;
