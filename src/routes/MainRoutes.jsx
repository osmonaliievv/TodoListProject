import { Route, Routes } from "react-router-dom";
import ScrollToTop from "../components/ScrollToTop/ScrollToTop";
import Tasks from "../pages/Tasks/Tasks";
import ProfilePage from "../pages/ProfilePage/ProfilePage";

const MainRoutes = () => {
  const routes = [
    { id: 1, path: "/", element: <Tasks /> },
    { id: 2, path: "/profile", element: <ProfilePage /> },
  ];
  return (
    <>
      <ScrollToTop />
      <Routes>
        {routes.map(({ id, path, element }) => (
          <Route key={id} path={path} element={element} />
        ))}
      </Routes>
    </>
  );
};

export default MainRoutes;
