import { useDropdown } from "./dropdown-context";
import PropTypes from "prop-types";
const Select = ({ placeholder }) => {
  const { show, label, setShow } = useDropdown();
  return (
    <>
      <div
        className={`w-full p-8 border-[0.15rem] cursor-pointer rounded-2xl flex items-center justify-between transition-all ${
          show
            ? "border-primaryColor"
            : label
            ? "border-primaryColor"
            : "bg-grayLight border-[#ccc]"
        }`}
        onClick={() => setShow(!show)}
      >
        <span
          className={`${
            label ? "font-medium" : "text-gray-500"
          } first-letter:uppercase`}
        >
          {label || placeholder}
        </span>

        <div className={`${show ? "" : "rotate-180"} transition-transform `}>
          <svg
            width="15"
            height="9"
            viewBox="0 0 15 9"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6.62401 1.05033L0.974021 6.71316C0.880292 6.80617 0.805898 6.91682 0.75513 7.03874C0.704361 7.16066 0.678223 7.29143 0.678223 7.42351C0.678223 7.55559 0.704361 7.68636 0.75513 7.80828C0.805898 7.9302 0.880292 8.04086 0.974021 8.13387C1.16138 8.32021 1.41483 8.4248 1.67902 8.4248C1.94321 8.4248 2.19666 8.32021 2.38402 8.13387L7.38401 3.18139L12.334 8.13387C12.5214 8.32021 12.7748 8.4248 13.039 8.4248C13.3032 8.4248 13.5566 8.32021 13.744 8.13387C13.8385 8.04121 13.9137 7.93071 13.9652 7.80877C14.0167 7.68683 14.0435 7.55589 14.044 7.42351C14.0435 7.29114 14.0167 7.16019 13.9652 7.03825C13.9137 6.91632 13.8385 6.80582 13.744 6.71316L8.09401 1.05033C8.00037 0.948772 7.88672 0.867723 7.76022 0.812287C7.63372 0.756853 7.49712 0.728233 7.35901 0.728233C7.22091 0.728233 7.08431 0.756853 6.95781 0.812287C6.83131 0.867723 6.71766 0.948772 6.62401 1.05033Z"
              fill="#84878B"
            />
          </svg>
        </div>
      </div>
    </>
  );
};
Select.propTypes = {
  placeholder: PropTypes.string,
};
export default Select;
