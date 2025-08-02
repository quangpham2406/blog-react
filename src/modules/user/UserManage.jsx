import { useEffect, useState } from "react";
import { Button } from "../../components/button";
import DashboardHeading from "../dashboard/DashboardHeading";
import UserTable from "./UserTable";
import { useDebounce } from "../../hooks/useDebounce";

const UserManage = () => {
  const [filter, setFilter] = useState("");
  const { debounce } = useDebounce(filter);

  const handleSearchUser = (e) => {
    setFilter(e.target.value);
  };
  useEffect(() => {
    document.title = "Manage Users";
  }, []);
  return (
    <div>
      <DashboardHeading title="Users" desc="Manage your user">
        {" "}
        <Button type="button" to="/manage/add-user" buttonType="secondaryColor">
          add new user
        </Button>
      </DashboardHeading>
      <div className="flex justify-end mb-10 ">
        <div className="overflow-hidden border border-gray-400 rounded-md">
          <input
            onChange={handleSearchUser}
            type="search"
            className="px-10 py-5"
            placeholder="Search user"
          />
        </div>
      </div>
      <UserTable debounce={debounce} />
    </div>
  );
};

export default UserManage;
