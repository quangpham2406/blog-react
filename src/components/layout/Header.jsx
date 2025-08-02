import styled from "styled-components";
import { Button } from "../button";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/auth-context";

const HeaderStyles = styled.header`
  font-size: 1.6rem;
  padding: 4rem 0;

  .header-main {
    display: flex;
    align-items: center;
  }
  .logo {
    display: block;
    max-width: 50px;
  }
  .menu {
    display: flex;
    align-items: center;
    gap: 2rem;
    margin-left: 4rem;
    list-style: none;
    font-weight: 500;
  }

  .search {
    position: relative;
    margin-left: auto;
    margin-right: 1.6rem;
    width: 100%;
    max-width: 320px;
    display: flex;
    align-items: center;
    &-input {
      flex: 1;
      font-weight: 500;
      padding: 2rem 6rem 2rem 2rem;
      border: 1px solid #ccc;
      border-radius: 0.8rem;
    }
    &-icon {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      right: 2rem;
      color: #cfcfcf;
      cursor: pointer;
      transition: color 0.3s ease;
    }
  }

  .header-auth {
    margin-left: 1rem;
  }
  @media screen and (max-width: 1023.98px) {
    .logo {
      max-width: 30px;
    }
    .menu,
    .search,
    .header-button,
    .header-auth {
      display: none;
    }
  }
`;

function getLastName(name) {
  if (!name) return "";
  const length = name.split(" ").length;
  return name.split(" ")[length - 1] || "";
}

const menuLinks = [
  {
    url: "/",
    title: "Home",
  },
  {
    url: "/blog",
    title: "Blog",
  },
  {
    url: "/contact",
    title: "Contact",
  },
];
const Header = () => {
  const { userInfo } = useAuth();
  const navigate = useNavigate();
  return (
    <HeaderStyles>
      <div className="container">
        <div className="header-main">
          <NavLink to="/">
            <img
              srcSet="./monkeylogo.png 2x"
              alt="monkey-blogging"
              className="logo"
            />
          </NavLink>
          <ul className="menu">
            {menuLinks?.map((item) => (
              <li key={item.title} className="menu-item">
                <NavLink to={item.url}>{item.title}</NavLink>
              </li>
            ))}
          </ul>
          <div className="search">
            <input
              type="text"
              className="search-input"
              placeholder="Search posts..."
            />
            <span className="search-icon">
              <svg
                width="18"
                height="17"
                viewBox="0 0 18 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <ellipse
                  cx="7.66669"
                  cy="7.05161"
                  rx="6.66669"
                  ry="6.05161"
                  stroke="#999999"
                  strokeWidth="1.5"
                />
                <path
                  d="M17.0001 15.5237L15.2223 13.9099L14.3334 13.103L12.5557 11.4893"
                  stroke="#999999"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M11.6665 12.2964C12.9671 12.1544 13.3706 11.8067 13.4443 10.6826"
                  stroke="#999999"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </div>
          {!userInfo ? (
            <Button
              type="button"
              width={"191px"}
              height={"59px"}
              style={{ margin: "0", borderRadius: " 0.8rem" }}
              to={"/user/signin"}
            >
              Sign In
            </Button>
          ) : (
            <div className="header-auth">
              <span>Welcome back, </span>
              <strong
                className="text-primary"
                onClick={() => navigate("/dashboard")}
              >
                {getLastName(userInfo?.fullname)}
              </strong>
            </div>
          )}
        </div>
      </div>
    </HeaderStyles>
  );
};

export default Header;
