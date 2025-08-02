import { useState } from "react";
import Input from "./Input";
import { IconEyeClose, IconEyeOpen } from "../icon";
import PropTypes from "prop-types";

const InputPasswordToggle = ({ control, ...props }) => {
  const [togglePassword, setTogglePassword] = useState(false);
  return (
    <Input
      control={control}
      type={togglePassword ? "text" : "password"}
      {...props}
    >
      {togglePassword ? (
        <IconEyeClose onClick={() => setTogglePassword(false)} />
      ) : (
        <IconEyeOpen onClick={() => setTogglePassword(true)} />
      )}
    </Input>
  );
};
InputPasswordToggle.propTypes = {
  control: PropTypes.object,
};

export default InputPasswordToggle;
