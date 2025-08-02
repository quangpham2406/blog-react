import { createContext, useContext } from "react";
import PropTypes from "prop-types";
const Dropdown = createContext();
const DropdownProvider = (props) => {
  return <Dropdown.Provider value={props}>{props.children}</Dropdown.Provider>;
};

DropdownProvider.propTypes = {
  children: PropTypes.node,
};
const useDropdown = () => {
  const context = useContext(Dropdown);
  if (!context)
    throw new Error("useDropdown must be used within DropdownProvider");
  return context;
};
// eslint-disable-next-line react-refresh/only-export-components
export { DropdownProvider, useDropdown };
