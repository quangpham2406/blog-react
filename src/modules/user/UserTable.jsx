import { useEffect, useState } from "react";
import Table from "../../components/table/Table";
import ActionDelete from "../../components/action/ActionDelete";
import ActionEdit from "../../components/action/ActionEdit";
import Button from "../../components/button/Button";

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
import { useNavigate } from "react-router-dom";
import { statusUser, userRole } from "../../utils/constants";
import { LabelStatus } from "../../components/label";
import Swal from "sweetalert2";
import PropTypes from "prop-types";
const USER_PER_PAGE = 3;
const UserTable = ({ debounce = "" }) => {
  const navigate = useNavigate();
  const [userList, setUserList] = useState([]);
  const [lastDoc, setLastDoc] = useState();
  const [totalResult, setTotalResult] = useState(0);
  useEffect(() => {
    const colRef = collection(db, "users");
    const getSizeResult = !debounce
      ? query(colRef, orderBy("fullname"))
      : query(
          colRef,
          orderBy("fullname"),
          startAt(debounce),
          endAt(debounce + "\uf8ff")
        );
    onSnapshot(getSizeResult, (snapshot) => setTotalResult(snapshot.size));
    const q = !debounce
      ? query(colRef, orderBy("fullname"), limit(USER_PER_PAGE))
      : query(
          colRef,
          orderBy("fullname"),
          startAt(debounce),
          endAt(debounce + "\uf8ff"),
          limit(USER_PER_PAGE)
        );

    onSnapshot(q, (snapshot) => {
      const array = [];
      snapshot.forEach((snap) => {
        array.push({ id: snap.id, ...snap.data() });
      });
      setUserList(array);
    });
    async function handlePagination() {
      const documentSnapshots = await getDocs(q);
      const lastVisible =
        documentSnapshots.docs[documentSnapshots.docs.length - 1];
      setLastDoc(lastVisible);
    }
    handlePagination();
  }, [debounce]);
  const handleDeleteUser = (user) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      try {
        if (result.isConfirmed) {
          await deleteDoc(doc(db, "users", user.id));

          Swal.fire({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success",
          });
        }
      } catch (error) {
        console.error(error);
      }
    });
  };
  const handleLoadMoreUsers = async () => {
    const q = !debounce
      ? query(
          collection(db, "users"),
          orderBy("fullname"),
          startAfter(lastDoc),
          limit(USER_PER_PAGE)
        )
      : query(
          collection(db, "users"),
          orderBy("fullname"),
          startAt(debounce),
          endAt(debounce + "\uf8ff"),
          startAfter(lastDoc),
          limit(USER_PER_PAGE)
        );
    onSnapshot(q, (snapshot) => {
      let array = [];
      snapshot.forEach((snap) => {
        array.push({ id: snap.id, ...snap.data() });
      });
      setUserList([...userList, ...array]);
    });
    const documentSnapshots = await getDocs(q);
    const lastVisible =
      documentSnapshots.docs[documentSnapshots.docs.length - 1];
    setLastDoc(lastVisible);
  };
  return (
    <div>
      <Table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Info</th>
            <th>Username</th>
            <th>Email address</th>
            <th>Status</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {userList?.length > 0 &&
            userList.map((item, index) => (
              <tr key={item.id}>
                <td>{index}</td>
                <td>
                  <div className="flex items-center gap-x-3 ">
                    <div className="size-[4rem]">
                      <img
                        src={item?.avatar || " ../../../public/avatar.png"}
                        alt="avatar"
                        className="object-cover bg-gray-200 size-full rounded-[0.6rem]"
                      />
                    </div>
                    <div className="flex-1">
                      <h3>{item?.fullname}</h3>
                      <time className="text-[1.4rem] text-gray-400">
                        {new Date(
                          item.createdAt.seconds * 1000
                        ).toLocaleDateString("vi-Vi")}
                      </time>
                    </div>
                  </div>
                </td>
                <td title={item.username}>
                  {item.username?.length > 10
                    ? item.username.slice(0, 10) + "..."
                    : item.username}
                </td>
                <td title={item.email}>{item.email.slice(0, 10) + "..."}</td>
                <td>
                  <LabelStatus
                    type={
                      item.status === statusUser.ACTIVE
                        ? "success"
                        : item.status === statusUser.PENDING
                        ? "warning"
                        : "danger"
                    }
                  >
                    {item.status === statusUser.ACTIVE
                      ? "Active"
                      : item.status === statusUser.PENDING
                      ? "Pending"
                      : "Ban"}
                  </LabelStatus>
                </td>
                <td>
                  {item.role === userRole.ADMIN
                    ? "Admin"
                    : item.role === userRole.MOD
                    ? "Mod"
                    : "User"}
                </td>
                <td>
                  <div className="flex items-center gap-x-3">
                    <ActionEdit
                      onClick={() =>
                        navigate(`/manage/update-user?id=${item.id}`)
                      }
                    ></ActionEdit>
                    <ActionDelete
                      onClick={() => handleDeleteUser(item)}
                    ></ActionDelete>
                  </div>
                </td>
              </tr>
            ))}
        </tbody>
      </Table>
      {totalResult > userList?.length && (
        <div className="mt-10">
          <Button
            type="button"
            onClick={handleLoadMoreUsers}
            width="20rem"
            height="6rem"
          >
            Load more
          </Button>
        </div>
      )}
    </div>
  );
};

UserTable.propTypes = {
  debounce: PropTypes.string,
};

export default UserTable;
