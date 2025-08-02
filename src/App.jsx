import { Route, Routes } from "react-router-dom";
import { AuthProvider } from "./contexts/auth-context";
import UserPage from "./pages/UserPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import DashboardLayout from "./modules/dashboard/DashboardLayout";
import DashboardPage from "./pages/DashboardPage";
import PostManage from "./modules/posts/PostManage";
import PostAddNew from "./modules/posts/PostAddNew";
import CategoryManage from "./modules/category/CategoryManage";
import CategoryAddNew from "./modules/category/CategoryAddNew";
import CategoryUpdate from "./modules/category/CategoryUpdate";
import UserManage from "./modules/user/UserManage";
import UserAddNew from "./modules/user/UserAddNew";
import UserUpdate from "./modules/user/UserUpdate";
import PostUpdate from "./modules/posts/PostUpdate";
import PostDetailsPage from "./pages/PostDetailsPage";
function App() {
  return (
    <>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/user/signup" element={<UserPage></UserPage>} />
          <Route path="/user/signin" element={<UserPage signIn />} />
          <Route path="*" element={<NotFoundPage />} />
          <Route path="/:slug" element={<PostDetailsPage />} />
          <Route element={<DashboardLayout></DashboardLayout>}>
            <Route path="/dashboard" element={<DashboardPage />}></Route>
            <Route path="/manage/posts" element={<PostManage />}></Route>
            <Route path="/manage/add-post" element={<PostAddNew />}></Route>

            <Route
              path="/manage/update-post"
              element={<PostUpdate></PostUpdate>}
            ></Route>
            <Route path="/manage/category" element={<CategoryManage />}></Route>
            <Route
              path="/manage/add-category"
              element={<CategoryAddNew />}
            ></Route>
            <Route
              path="/manage/update-category"
              element={<CategoryUpdate />}
            ></Route>
            <Route path="/manage/user" element={<UserManage />}></Route>
            <Route path="/manage/add-user" element={<UserAddNew />}></Route>
            <Route path="/manage/update-user" element={<UserUpdate />}></Route>
            {/* <Route
                path="/profile"
                element={<UserProfile></UserProfile>}
              ></Route> */}
          </Route>
        </Routes>
      </AuthProvider>
    </>
  );
}
export default App;
