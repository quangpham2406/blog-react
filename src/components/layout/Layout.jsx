import Footer from "./Footer";
import Header from "./Header";
import PropTypes from "prop-types";

const Layout = ({ children: body }) => {
  return (
    <>
      <Header></Header>
      {body}
      <Footer></Footer>
    </>
  );
};
Layout.propTypes = {
  children: PropTypes.node,
};
export default Layout;
