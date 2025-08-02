import PropTypes from "prop-types";
import styled from "styled-components";

const ActionEditStyles = styled.span`
  &:hover {
    background-color: ${(props) => props.theme.accent};
    color: white;
    transition: background-color 0.3 ease;
  }
`;
const ActionEdit = ({ onClick = () => {} }) => {
  return (
    <ActionEditStyles
      className="flex items-center justify-center size-[4rem] border border-gray-200 rounded cursor-pointer"
      onClick={onClick}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="size-[2rem]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
        />
      </svg>
    </ActionEditStyles>
  );
};
ActionEdit.propTypes = {
  onClick: PropTypes.func,
};
export default ActionEdit;
