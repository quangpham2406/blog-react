import { DropdownProvider } from "./dropdown-context";
import PropTypes from "prop-types";
import useClickOutSide from "../../hooks/useClickOutSide";

const Dropdown = ({ children, ...props }) => {
  const { show, setShow, nodeRef } = useClickOutSide();
  return (
    <DropdownProvider show={show} setShow={setShow} {...props}>
      <div className="relative w-full" ref={nodeRef}>
        {children}
      </div>
    </DropdownProvider>
  );
};
Dropdown.propTypes = {
  children: PropTypes.node,
  name: PropTypes.string,
};
export default Dropdown;
