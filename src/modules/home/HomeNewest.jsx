import styled from "styled-components";
import Heading from "../../components/layout/Heading";
import PostNewestLarge from "../posts/PostNewestLarge";
import PostNewestItem from "../posts/PostNewestItem";
import PostItem from "../posts/PostItem";

const HomeNewestStyles = styled.div`
  .layout {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-gap: 4rem;
    margin-bottom: 6.4rem;
    align-items: start;
  }
  .sidebar {
    padding: 2.8rem 2rem;
    background-color: #f3edff;
    border-radius: 1.6rem;
  }
`;

const HomeNewest = () => {
  return (
    <HomeNewestStyles className="home-block">
      <div className="container">
        <Heading>Newest update</Heading>
        <div className="layout">
          <PostNewestLarge></PostNewestLarge>
          <div className="sidebar">
            <PostNewestItem></PostNewestItem>
            <PostNewestItem></PostNewestItem>
            <PostNewestItem></PostNewestItem>
          </div>
        </div>
        <div className="grid-layout grid-layout--primary">
          <PostItem></PostItem>
          <PostItem></PostItem>
          <PostItem></PostItem>
          <PostItem></PostItem>
        </div>
      </div>
    </HomeNewestStyles>
  );
};

export default HomeNewest;
