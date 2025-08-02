import PropTypes from "prop-types";
const Toggle = (props) => {
  const { name, on, onClick, ...rest } = props;
  return (
    <label htmlFor={name}>
      <input
        type="checkbox"
        name={name}
        id={name}
        checked={on}
        className="hidden"
        onChange={() => {}}
        onClick={onClick}
      />
      <div
        className={`w-[7rem] h-[4.2rem] cursor-pointer rounded-full relative inline-block p-[0.4rem] transition-all ${
          on ? "bg-primaryColor" : "bg-grayLight"
        }`}
        {...rest}
      >
        <span
          className={`size-[3.4rem] bg-white rounded-full absolute transition-transform ${
            on ? "translate-x-[2.8rem]" : ""
          }`}
        ></span>
      </div>
    </label>
  );
};
Toggle.propTypes = {
  name: PropTypes.string,
  onClick: PropTypes.func,
  on: PropTypes.bool,
};
export default Toggle;
