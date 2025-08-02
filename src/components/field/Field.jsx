import styled from "styled-components";
import PropTypes from "prop-types";
const FieldStyles = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  row-gap: 1rem;
  margin-bottom: 2rem;
`;
const Field = ({ children, ...props }) => {
  return <FieldStyles {...props}>{children}</FieldStyles>;
};
Field.propTypes = {
  children: PropTypes.node.isRequired,
};
export default Field;
