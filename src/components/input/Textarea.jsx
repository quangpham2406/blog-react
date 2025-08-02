import { useController } from "react-hook-form";

import styled from "styled-components";
import PropTypes from "prop-types";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const InputStyles = styled.div`
  position: relative;
  width: 100%;
  margin-bottom: 2.6rem;

  label {
    position: absolute;
    left: 2rem;
    top: 3rem;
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

  textarea {
    width: 100%;
    padding: 2rem;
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
    /* min-height: 15rem; */
    resize: none;
    overflow: hidden;
  }

  /* input::-webkit-input-placeholder {
    color: #84878b;
  }
  input::-moz-input-placeholder {
    color: #84878b;
  } */
`;

const Textarea = ({
  type = "text",
  name = "",
  control,
  placeholder,
  ...props
}) => {
  const { field } = useController({
    control,
    name,
    defaultValue: "",
  });
  const textAreaRef = useRef(null);
  const [textareaHeight, setTextareaHeight] = useState("auto");
  const [parentHeight, setParentHeight] = useState("auto");
  const [text, setText] = useState("demo");
  const handleChange = (e) => {
    setTextareaHeight("auto");
    setText(e.target.value);
    // field.onChange(e);
  };
  useLayoutEffect(() => {
    setTextareaHeight(`${textAreaRef?.current?.scrollHeight}px`);
    setParentHeight(`${textAreaRef?.current?.scrollHeight}px`);
  }, [text]);
  return (
    <InputStyles style={{ minHeight: parentHeight }}>
      <textarea
        type={type}
        id={name}
        value={text}
        ref={textAreaRef}
        style={{ height: textareaHeight }}
        placeholder=""
        // {...field}
        onChange={handleChange}
        // {...props}
      />
      {placeholder?.length > 0 && <label htmlFor={name}>{placeholder}</label>}
    </InputStyles>
  );
};
Textarea.propTypes = {
  type: PropTypes.string,
  id: PropTypes.string,
  name: PropTypes.string,
  placeholder: PropTypes.string,
  control: PropTypes.object,
};

export default Textarea;
