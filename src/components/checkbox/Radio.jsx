import PropTypes from "prop-types";
import { useController } from "react-hook-form";
import styled from "styled-components";

const RadioCustom = styled.div`
  transform: translateY(-0.25rem);
  input:checked + & {
    background-color: ${(props) => props.theme.primaryColor};
    box-shadow: 0 0 0 1.5px white,
      0 0 0 3.5px ${(props) => props.theme.primaryColor};
  }
`;
const Radio = ({ children, name, id, control, value, ...props }) => {
  const { field } = useController({
    control,
    name,
  });
  return (
    <label className="flex items-center cursor-pointer gap-x-3">
      <input
        type="radio"
        name={name}
        id={id}
        className="hidden"
        {...field}
        {...props}
        value={value}
      />
      <RadioCustom className=" size-6 rounded-[999px] bg-grayLight transition-all"></RadioCustom>
      <span className="font-medium ">{children}</span>
    </label>
  );
};
Radio.propTypes = {
  children: PropTypes.node,
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  value: PropTypes.number,
  control: PropTypes.object.isRequired,
  props: PropTypes.node,
};
export default Radio;
