import { useEffect, useState } from "react";
import { Table } from "../../components/table";
import {
  collection,
  deleteDoc,
  doc,
  endAt,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  startAfter,
  startAt,
} from "firebase/firestore";
import { db } from "../../firebase/firebase-config";
import { ActionDelete, ActionEdit, ActionView } from "../../components/action";
import { LabelStatus } from "../../components/label";
import { statusPost } from "../../utils/constants";
import Swal from "sweetalert2";
import { useDebounce } from "../../hooks/useDebounce";
import { Button } from "../../components/button";
import { useNavigate } from "react-router-dom";
import DashboardHeading from "../dashboard/DashboardHeading";

function getFirstName(fullName) {
  const arrName = fullName.split(" ");
  return `${arrName[arrName.length - 1]}`;
}
const POSTS_PER_PAGE = 3;
const PostManage = () => {
  const [postList, setPostList] = useState([]);
  const [filter, setFilter] = useState("");
  const { debounce } = useDebounce(filter);
  const [lastDoc, setLastDoc] = useState();
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();
  useEffect(() => {
    document.title = "Manage Posts";
  }, []);
  useEffect(() => {
    async function fetch() {
      const colRef = collection(db, "posts");
      const getSizeResult = !debounce
        ? query(colRef, orderBy("title"))
        : query(
            colRef,
            orderBy("title"),
            startAt(debounce),
            endAt(debounce + "\uf8ff")
          );
      onSnapshot(getSizeResult, (snapshot) => setTotal(snapshot.size));
      const q = !debounce
        ? query(colRef, orderBy("createdAt", "desc"), limit(POSTS_PER_PAGE))
        : query(
            colRef,
            orderBy("title"),
            startAt(debounce),
            endAt(debounce + "\uf8ff"),
            limit(POSTS_PER_PAGE)
          );
      onSnapshot(q, (snapshot) => {
        let result = [];
        snapshot.forEach((doc) => {
          result.push({ id: doc.id, ...doc.data() });
        });
        setPostList(result);
      });
      const documentSnapshots = await getDocs(q);
      setLastDoc(documentSnapshots.docs[documentSnapshots.size - 1]);
    }
    fetch();
  }, [debounce]);

  const handleDeletePost = async (id) => {
    await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    })
      .then(async (result) => {
        if (result.isConfirmed) {
          const singleDoc = doc(db, "posts", id);
          await deleteDoc(singleDoc);
          Swal.fire({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success",
          });
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };
  const handleLoadMoreCategory = async () => {
    const next = !debounce
      ? query(
          collection(db, "posts"),
          orderBy("createdAt", "desc"),
          startAfter(lastDoc),
          limit(POSTS_PER_PAGE)
        )
      : query(
          collection(db, "posts"),
          orderBy("title"),
          startAt(debounce),
          endAt(debounce + "\uf8ff"),
          startAfter(lastDoc),
          limit(POSTS_PER_PAGE)
        );
    onSnapshot(next, (snapShot) => {
      let results = [];
      snapShot.forEach((item) => {
        results.push({ id: item.id, ...item.data() });
      });
      setPostList([...postList, ...results]);
    });
    const documentSnapshots = await getDocs(next);
    const lastVisible =
      documentSnapshots.docs[documentSnapshots.docs.length - 1];
    setLastDoc(lastVisible);
  };

  return (
    <div>
      <DashboardHeading title="Manage post" />
      <div className="flex items-center justify-end mb-10">
        <div className="border-[0.1rem] border-gray-400 rounded-lg overflow-hidden">
          <input
            type="search"
            placeholder="Search posts"
            className="px-10 py-5"
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
      </div>
      <Table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Post</th>
            <th>Category</th>
            <th>Author</th>
            <th>Status</th>
            <th>Feature</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {postList.length > 0 &&
            postList.map((post, index) => (
              <tr key={post.id}>
                <td>{index}</td>
                <td>
                  <div className="flex items-center gap-x-3">
                    <div className=" w-[66px] h-[55px] ">
                      <img
                        src={post.image_url || "../../no-thumbnail.png"}
                        alt="thumb"
                        className="object-cover rounded size-full"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold max-w-[30rem] whitespace-pre-wrap">
                        {post.title}
                      </h3>
                      <time className="text-xl text-gray-500">
                        Date:{" "}
                        {new Date(
                          post?.createdAt.seconds * 1000
                        ).toLocaleDateString()}
                      </time>
                    </div>
                  </div>
                </td>
                <td>
                  <p
                    title={post.categories
                      .map(
                        (cate) =>
                          String(cate.name).charAt(0).toUpperCase() +
                          String(cate.name).slice(1)
                      )
                      .join("\n")}
                    className="text-gray-500 capitalize"
                  >
                    {`${post.categories[0].name} ${
                      post.categories.length > 1 ? "..." : ""
                    }`}
                  </p>
                </td>
                <td>
                  <span title={post.user.fullname} className="text-gray-500">
                    {getFirstName(post.user.fullname)}
                  </span>
                </td>
                <td>
                  <LabelStatus
                    type={
                      post.status === statusPost.APPROVED
                        ? "success"
                        : post.status === statusPost.PENDING
                        ? "warning"
                        : "danger"
                    }
                  >
                    {post.status === statusPost.APPROVED
                      ? "Success"
                      : post.status === statusPost.PENDING
                      ? "Pending"
                      : "Rejected"}
                  </LabelStatus>
                </td>
                <td>
                  <LabelStatus type={post.hot ? "success" : "danger"}>
                    {post.hot ? "Yes" : "None"}
                  </LabelStatus>
                </td>
                <td>
                  <div className="flex items-center text-gray-500 gap-x-3">
                    <ActionView
                      onClick={() => navigate(`/${post.slug}-${post.id}`)}
                    />
                    <ActionEdit
                      onClick={() =>
                        navigate(`/manage/update-post?id=${post.id}`)
                      }
                    />
                    <ActionDelete onClick={() => handleDeletePost(post.id)} />
                  </div>
                </td>
              </tr>
            ))}
        </tbody>
      </Table>
      {total > postList.length && (
        <div className="mt-10">
          <Button
            onClick={handleLoadMoreCategory}
            width="20rem"
            height="6rem"
            type="button"
          >
            Load more
          </Button>
        </div>
      )}
    </div>
  );
};
export default PostManage;
