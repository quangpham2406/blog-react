import styled from "styled-components";
import Heading from "../../components/layout/Heading";
import PostFeatureItem from "../posts/PostFeatureItem";
import { statusPost } from "../../utils/constants.js";
import { useEffect, useState } from "react";
import {
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { db } from "../../firebase/firebase-config";
const HomeFeatureStyles = styled.div``;

const HomeFeature = () => {
  const [postList, setPostList] = useState([]);
  useEffect(() => {
    const colRef = collection(db, "posts");
    const queries = query(
      colRef,
      where("status", "==", statusPost.APPROVED),
      where("hot", "==", true),
      orderBy("createdAt"),
      limit(3)
    );
    onSnapshot(queries, (snapshot) => {
      let posts = [];
      snapshot.forEach((snapshot) => {
        posts.push({ id: snapshot.id, ...snapshot.data() });
      });
      setPostList(posts);
    });
  }, []);
  if (postList.length <= 0) return null;
  return (
    <HomeFeatureStyles className="home-block">
      <div className="container">
        <Heading>Feature</Heading>
        <div className="grid-layout">
          {postList.map((post) => (
            <PostFeatureItem key={post.id} data={post}></PostFeatureItem>
          ))}
        </div>
      </div>
    </HomeFeatureStyles>
  );
};

export default HomeFeature;
