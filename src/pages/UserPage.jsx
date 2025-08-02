import { UserForm } from "../components/user";
import PropTypes from "prop-types";
import { useAuth } from "../contexts/auth-context";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
const UserPage = ({ signIn }) => {
  const navigate = useNavigate();
  const { userInfo } = useAuth();

  useEffect(() => {
    if (userInfo?.email) navigate("/");
  }, [navigate, userInfo]);

  return <UserForm signIn={signIn}></UserForm>;
};
UserPage.propTypes = {
  signIn: PropTypes.bool,
};
export default UserPage;
