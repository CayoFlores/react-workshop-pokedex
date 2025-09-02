import { createBrowserRouter } from "react-router-dom";
import Login, { loginAction } from "./auth/Login";
import Signup from "./auth/Signup";
import AuthLayout from "./layouts/AuthLayout";
import { signupAction } from "./auth/Signup";
import AppLayout, { appLoader } from "./layouts/AppLayout";
import Search from "./app/Search";
import Favorites from "./app/Favorites";
import Profile, { profileLoader } from "./app/Profile";
import { actionSearch } from "./app/Search";
import { profileAction } from "./app/Profile/action";
import { authLoader } from "./layouts/AuthLayout";
import ErrorPage from "./components/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "auth",
    element: <AuthLayout />,
    loader: authLoader,
    // errorElement: <ErrorPage />,
    children: [
      { path: "login", element: <Login />, action: loginAction },
      { path: "signup", element: <Signup />, action: signupAction },
    ],
  },
  {
    path: "/",
    element: <AppLayout />,
    loader: appLoader,
    errorElement: <ErrorPage />,
    children: [
      { path: "search", element: <Search />, action: actionSearch },
      { path: "favorites", element: <Favorites /> },
      {
        path: "profile",
        element: <Profile />,
        loader: profileLoader,
        action: profileAction,
      },
    ],
  },
]);
