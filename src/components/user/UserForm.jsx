import { useEffect, useState } from "react";
import styled from "styled-components";
import Overlay from "./Overlay";
import SignIn from "./SignIn";
import SignUp from "./SignUp";
import { NavLink, useNavigate } from "react-router-dom";
import PropTypes from "prop-types";

const UserFormStyles = styled.div`
  min-height: 100vh;
  padding: 3rem;
  font-size: 1.6rem;

  .containers {
    background: linear-gradient(107.61deg, #00a7b4 15.59%, #a4d96c 87.25%);
    border-radius: 1rem;
    overflow: hidden;
    display: flex;
    align-items: center;
    box-shadow: 0 14px 28px rgba(0, 0, 0, 0.25), 0 10px 10px rgba(0, 0, 0, 0.22);
    & > div {
      flex: 1;
      padding: 3rem;
    }
    h1 {
      text-align: center;
      color: ${(props) => props.theme.primaryColor};
      font-weight: bold;
      font-size: 4rem;
      margin-bottom: 2rem;
    }

    .form-container,
    .overlay-container {
      transition: transform 1s ease;
    }

    .form-container {
      min-height: 660px;
      background-color: white;
      color: #000;
      .logo {
        margin: 0 auto 2rem;
      }
    }
    .active-sign-in {
      &.form-container {
        transform: translateX(-100%);
        form {
          animation: showSignIn 1.2s ease-in-out;
        }
      }
      &.overlay-container {
        animation: showSignIn 1.2s ease-in-out;
        transform: translateX(100%);
      }
    }

    .active-sign-up {
      &.form-container {
        form {
          animation: showSignUp 1.2s ease-in-out;
        }
      }
      &.overlay-container {
        animation: showSignUp 1.2s ease-in-out;
      }
    }

    @keyframes showSignUp {
      0%,
      10% {
        opacity: 0;
      }
      49.999% {
        opacity: 0.5;
      }
      75% {
        opacity: 0.75;
      }
      100% {
        opacity: 1;
      }
    }

    @keyframes showSignIn {
      0%,
      10% {
        opacity: 0;
      }
      49.999% {
        opacity: 0.5;
      }
      75% {
        opacity: 0.75;
      }
      100% {
        opacity: 1;
      }
    }
  }
`;
const UserForm = ({ signIn }) => {
  const [toggle, setToggle] = useState(!!signIn);
  const navigate = useNavigate();

  useEffect(() => {
    const overlayContianer = document.querySelector(".overlay-container");
    const formContainer = document.querySelector(".form-container");
    const btnForm = document.getElementById("button");
    if (toggle) {
      overlayContianer.classList.add("active-sign-in");
      formContainer.classList.add("active-sign-in");
    }
    const handleSwitchToSignIn = () => {
      // overlayContianer.classList.toggle("active-sign-in", !toggle);
      // formContainer.classList.toggle("active-sign-in", !toggle);

      overlayContianer.classList.remove("active-sign-in");
      formContainer.classList.remove("active-sign-in");
      overlayContianer.classList.toggle("active-sign-up", toggle);
      formContainer.classList.toggle("active-sign-up", toggle);
      navigate(`/user/${toggle ? "signup" : "signin"}`);
      return setToggle(!toggle);
    };
    btnForm.addEventListener("click", handleSwitchToSignIn);
    return () => {
      btnForm.removeEventListener("click", handleSwitchToSignIn);
    };
  }, [navigate, toggle]);
  return (
    <UserFormStyles>
      <div className="container">
        <div className="containers">
          <div className="overlay-container">
            <Overlay toggle={toggle}></Overlay>
          </div>
          <div className="form-container">
            <NavLink to={"/"}>
              <img srcSet="/monkeylogo.png 2x" alt="" className="logo" />
            </NavLink>
            {toggle ? <SignIn></SignIn> : <SignUp></SignUp>}
          </div>
        </div>
      </div>
    </UserFormStyles>
  );
};
UserForm.propTypes = {
  signIn: PropTypes.bool,
};
export default UserForm;
