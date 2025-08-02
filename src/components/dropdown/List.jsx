import styled from "styled-components";
import { useDropdown } from "./dropdown-context";
import PropTypes from "prop-types";

const ListStyles = styled.div`
  scroll-behavior: smooth;
  overflow-wrap: break-word;
  &::-webkit-scrollbar-track {
    /* -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3); */
    border-radius: 1rem;
    background-color: #f5f5f5;
  }

  &::-webkit-scrollbar {
    width: 0.5rem;
    background-color: #f5f5f5;
  }

  &::-webkit-scrollbar-thumb {
    background-color: ${(props) => props.theme.primaryColor};
    border: 2px solid ${(props) => props.theme.primaryColor};
    border-radius: 1rem;
  }
`;
const List = ({ children }) => {
  const { show } = useDropdown();
  return (
    <>
      {show && (
        <ListStyles
          className="absolute left-0 w-full bg-white border-[0.15rem] border-[#ccc]
        max-h-[270px] overflow-y-auto z-[999] rounded-2xl shadow-2xl"
        >
          {children}
        </ListStyles>
      )}
    </>
  );
};

List.propTypes = {
  children: PropTypes.node,
};
export default List;
