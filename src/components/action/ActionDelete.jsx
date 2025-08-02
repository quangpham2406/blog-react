import PropTypes from "prop-types";
import styled from "styled-components";

const ActionDeleteStyles = styled.span`
  &:hover {
    background-color: #f43f5e;
    color: white;
    transition: background-color 0.3 ease;
  }
`;
const ActionDelete = ({ onClick = () => {} }) => {
  return (
    <ActionDeleteStyles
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
          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
        />
      </svg>
    </ActionDeleteStyles>
  );
};
ActionDelete.propTypes = {
  onClick: PropTypes.func,
};
export default ActionDelete;
