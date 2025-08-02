import PropTypes from "prop-types";
import { useDropdown } from "./dropdown-context";

const Option = ({ children, data }) => {
  const { setLabel, setShow, show, setCategorySelected, setValue } =
    useDropdown();
  return (
    <div
      className="p-8 font-medium cursor-pointer hover:bg-gray-200 first-letter:uppercase"
      onClick={() => {
        setLabel(children);
        setShow(!show);
        setCategorySelected((values) => {
          const isFree = values.some((value) => value.id === data.id);
          if (isFree) return values;
          const valueFinal = [
            ...values,
            { id: data.id, name: data.name, slug: data.slug },
          ].sort((a, b) => {
            if (a.name < b.name) return -1;
            else if (a.name > b.name) return 1;
            else return 0;
          });
          setValue("categories", valueFinal);
          return valueFinal;
        });
      }}
    >
      {children}
    </div>
  );
};
Option.propTypes = {
  children: PropTypes.node,
  data: PropTypes.object,
  setCategorySelected: PropTypes.func,
};
export default Option;
