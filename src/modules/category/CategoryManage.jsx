import { LabelStatus } from "../../components/label";
import { Table } from "../../components/table";
import DashboardHeading from "../dashboard/DashboardHeading";
import { ActionDelete, ActionView, ActionEdit } from "../../components/action";
import { useEffect, useState } from "react";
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
import { statusCategory } from "../../utils/constants";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import Button from "../../components/button/Button";
import { useDebounce } from "../../hooks/useDebounce";
import { lowerCase } from "lodash";

const CATEGORY_PER_PAGE = 4;

const CategoryManage = () => {
  const [categoryList, setCategoryList] = useState();
  const navigate = useNavigate();
  const [filter, setFilter] = useState("");
  const [lastDoc, setLastDoc] = useState();
  const [total, setTotal] = useState(0);
  const { debounce } = useDebounce(filter);
  useEffect(() => {
    document.title = "Manage Categories";
  }, []);
  useEffect(() => {
    async function fetch() {
      const colRef = collection(db, "categories");
      onSnapshot(colRef, (snapshot) => {
        setTotal(snapshot.size);
      });
      const q = !debounce
        ? query(
            colRef,
            orderBy("status"),
            orderBy("name"),
            limit(CATEGORY_PER_PAGE)
          )
        : query(
            colRef,
            orderBy("name"),
            startAt(debounce),
            endAt(debounce + "\uf8ff")
          );
      onSnapshot(q, (snapShot) => {
        // console.log(snapShot.size);
        let results = [];
        snapShot.forEach((item) => {
          results.push({ id: item.id, ...item.data() });
        });
        setCategoryList(results);
      });
      const documentSnapshots = await getDocs(q);

      const lastVisible =
        documentSnapshots.docs[documentSnapshots.docs.length - 1];
      setLastDoc(lastVisible);
    }
    fetch();
  }, [debounce]);
  const handleDeleteCategory = async (id) => {
    await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const singleDoc = doc(db, "categories", id);
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
        await deleteDoc(singleDoc);
      }
    });
  };
  const handleLoadMoreCategory = async () => {
    const next = query(
      collection(db, "categories"),
      orderBy("status"),
      orderBy("name"),
      startAfter(lastDoc),
      limit(CATEGORY_PER_PAGE)
    );
    onSnapshot(next, (snapShot) => {
      let results = [];
      snapShot.forEach((item) => {
        results.push({ id: item.id, ...item.data() });
      });
      setCategoryList([...categoryList, ...results]);
    });
    const documentSnapshots = await getDocs(next);
    const lastVisible =
      documentSnapshots.docs[documentSnapshots.docs.length - 1];
    setLastDoc(lastVisible);
  };

  return (
    <div>
      <DashboardHeading title="Categories" desc="Manage your category">
        <Button
          type="button"
          to="/manage/add-category"
          buttonType="secondaryColor"
        >
          Create category
        </Button>
      </DashboardHeading>
      <div className="flex items-center justify-end mb-10">
        <div className="border-[0.1rem] border-gray-400 rounded-lg overflow-hidden">
          <input
            type="search"
            placeholder="Search category"
            className="px-10 py-5"
            onChange={(e) => setFilter(lowerCase(e.target.value))}
          />
        </div>
      </div>
      <Table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Slug</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categoryList?.length > 0 &&
            categoryList?.map((item, index) => (
              <tr key={item.id}>
                <td>{index}</td>
                <td className="capitalize">{item.name}</td>
                <td>
                  <span className="italic text-gray-400">{item.slug}</span>
                </td>
                <td>
                  <LabelStatus
                    type={
                      item.status === statusCategory.APPROVED
                        ? "success"
                        : "warning"
                    }
                  >
                    {item.status === statusCategory.APPROVED
                      ? "Approved"
                      : "Unapproved"}
                  </LabelStatus>
                </td>
                <td>
                  <div className="flex items-center gap-x-3">
                    <ActionView></ActionView>
                    <ActionEdit
                      onClick={() =>
                        navigate(`/manage/update-category?id=${item.id}`)
                      }
                    ></ActionEdit>
                    <ActionDelete
                      onClick={() => handleDeleteCategory(item.id)}
                    ></ActionDelete>
                  </div>
                </td>
              </tr>
            ))}
        </tbody>
      </Table>
      {total > categoryList?.length && !debounce && (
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

export default CategoryManage;
