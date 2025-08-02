import { useController } from "react-hook-form";

import styled from "styled-components";
import PropTypes from "prop-types";

const InputStyles = styled.div`
  position: relative;
  width: 100%;
  margin-bottom: 2.6rem;

  label {
    position: absolute;
    left: 2rem;
    top: 50%;
    transform: translateY(-50%);
    color: #84878b;
    transition: all 0.2s ease-in-out;
    background-color: transparent;
    /* background-color: #e7ecf3; */
    cursor: text;
    -webkit-user-select: none; /* Safari */
    -ms-user-select: none; /* IE 10 and IE 11 */
    user-select: none; /* Standard syntax */
  }

  input {
    width: 100%;
    padding: ${(props) => (props.$hasIcon ? "2rem 6rem 2rem 2rem" : "2rem")};
    border: 0.15rem solid #ccc;
    background-color: #e7ecf3;
    border-radius: 1rem;
    outline: none;
    transition: all 0.4s ease;

    &:focus,
    &:not(:placeholder-shown) {
      background-color: white;
      border: 0.15rem solid ${(props) => props.theme.primaryColor};
    }

    &:focus + label,
    &:not(:placeholder-shown) + label {
      padding: 0 0.8rem;
      top: 0;
      color: ${(props) => props.theme.primaryColor};
      font-size: 1.4rem;
      background-color: #fff;
      letter-spacing: 0.1rem;
    }
    &:disabled {
      background-color: #e7ecf3;
    }
    &:disabled + label {
      visibility: hidden;
    }
  }

  /* input::-webkit-input-placeholder {
    color: #84878b;
  }
  input::-moz-input-placeholder {
    color: #84878b;
  } */

  .input-icon {
    position: absolute;
    right: 2rem;
    top: 50%;
    transform: translateY(-50%);
    cursor: pointer;
  }
`;

// const ErrorMessageStyles = styled.p`
//   position: absolute;
//   color: red;
//   size: 1.6rem;
//   left: 1.2rem;
//   top: calc(100% + 0.4rem);
// `;
const Input = ({
  type = "text",
  name = "",
  children,
  control,
  placeholder,
  ...props
}) => {
  const { field } = useController({
    control,
    name,
    defaultValue: "",
  });

  return (
    <InputStyles $hasIcon={children ? true : false}>
      <input type={type} id={name} placeholder="" {...field} {...props} />
      {placeholder?.length > 0 && <label htmlFor={name}>{placeholder}</label>}
      {children ? <div className="input-icon">{children}</div> : null}
    </InputStyles>
  );
};
Input.propTypes = {
  type: PropTypes.string,
  children: PropTypes.object,
  id: PropTypes.string,
  name: PropTypes.string,
  placeholder: PropTypes.string,
  control: PropTypes.object,
  errors: PropTypes.object,
};

export default Input;
