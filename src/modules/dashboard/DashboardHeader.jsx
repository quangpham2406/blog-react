import { Link, NavLink } from "react-router-dom";
import styled from "styled-components";
import { useAuth } from "../../contexts/auth-context";
import { Button } from "../../components/button";
const DashboardHeaderStyles = styled.div`
  background-color: white;
  padding: 2rem;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  .logo {
    display: flex;
    align-items: center;
    gap: 2rem;
    font-size: 1.8rem;
    font-weight: 600;
    img {
      max-width: 4rem;
    }
  }
  .header-avatar {
    width: 52px;
    height: 52px;
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 100rem;
    }
  }
  .header-right {
    display: flex;
    align-items: center;
    gap: 2rem;
  }
`;

const DashboardHeader = () => {
  const { userInfo } = useAuth();
  return (
    <DashboardHeaderStyles>
      <NavLink to="/" className="logo">
        <img
          srcSet="/monkeylogo.png 2x"
          alt="monkey-blogging"
          className="logo"
        />
        <span className="hidden lg:inline-block">Monkey Blogging</span>
      </NavLink>
      <div className="header-right">
        <Button
          to="/manage/add-post"
          className="header-button"
          height="52px"
          type="button"
        >
          Write new post
        </Button>
        <Link to="/profile" className="header-avatar">
          <img
            srcSet={userInfo?.avatar || "../../../public/avatar.png 2x"}
            alt="avatar"
            className="bg-gray-200"
          />
        </Link>
      </div>
    </DashboardHeaderStyles>
  );
};

export default DashboardHeader;
