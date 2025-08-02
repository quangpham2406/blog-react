import { NavLink } from "react-router-dom";
import styled from "styled-components";

const NotFoundPageStyles = styled.div`
  height: 100vh;
  font-size: 1.6rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  .logo {
    display: inline-block;
    margin-bottom: 4rem;
  }
  .heading {
    font-size: 6rem;
    font-weight: bold;
    margin-bottom: 4rem;
  }
  .back {
    display: inline-block;
    padding: 1.5rem 3rem;
    color: white;
    background-color: ${(props) => props.theme.primaryColor};
    border-radius: 0.4rem;
    font-weight: 500;
  }
`;
const NotFoundPage = () => {
  return (
    <NotFoundPageStyles>
      <NavLink className={"logo"}>
        <img srcSet="/monkeylogo.png 2x" alt="monkey-blogging" />
      </NavLink>
      <h1 className="heading">Oops! Page not found</h1>
      <NavLink to="/" className={"back"}>
        Back to home
      </NavLink>
    </NotFoundPageStyles>
  );
};

export default NotFoundPage;
