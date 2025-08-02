import PropTypes from "prop-types";
import { useDropdown } from "./dropdown-context";
const IconCheck = ({ data }) => {
  const { setCategorySelected, setValue } = useDropdown();
  return (
    <div className="inline-block p-3 m-2 text-[1.6rem] font-medium border rounded-lg text-green-500 bg-green-100">
      <div className="flex flex-row items-center justify-between gap-5">
        <p className="first-letter:uppercase">{data.name}</p>
        <div
          className="cursor-pointer"
          onClick={() => {
            setCategorySelected((values) => {
              const valueFinal = values.filter((value) => value.id !== data.id);
              setValue("categories", valueFinal);
              return valueFinal;
            });
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="red"
            className="size-[2.2rem]"
          >
            <path
              fillRule="evenodd"
              d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
IconCheck.propTypes = {
  data: PropTypes.object,
};
export default IconCheck;
