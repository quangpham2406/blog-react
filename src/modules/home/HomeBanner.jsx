import styled from "styled-components";
import { Button } from "../../components/button";

const HomeBannerStyles = styled.div`
  min-height: 520px;
  font-size: 16px;
  padding: 4rem 0;
  background-image: linear-gradient(
    to right bottom,
    ${(props) => props.theme.primaryColor},
    ${(props) => props.theme.secondaryColor}
  );
  a {
    display: inline-block;
  }

  .banner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    &-content {
      max-width: 600px;
      color: white;
    }
    &-heading {
      font-size: 3.6rem;
      margin-bottom: 2rem;
    }
    &-desc {
      line-height: 1.75;
      margin-bottom: 4rem;
    }
  }
`;
const HomeBanner = () => {
  return (
    <div className="home-block">
      <HomeBannerStyles>
        <div className="container">
          <div className="banner">
            <div className="banner-content">
              <h1 className="banner-heading">Monkey Blogging</h1>
              <p className="banner-desc">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque,
                est sapiente. Corrupti, ut fugit doloribus porro consequatur
                minima at aliquid iste numquam hic earum sequi fugiat. Aperiam
                ipsum vitae exercitationem!
              </p>
              <Button
                type="button"
                width={"230px"}
                height={"59px"}
                style={{ margin: "0", color: "#2EBAC1" }}
                buttonType="white"
                to={"/user/signin"}
              >
                get started
              </Button>
            </div>
            <div className="banner-image">
              <img src="/img-banner.png" alt="banner image" />
            </div>
          </div>
        </div>
      </HomeBannerStyles>
    </div>
  );
};

export default HomeBanner;
