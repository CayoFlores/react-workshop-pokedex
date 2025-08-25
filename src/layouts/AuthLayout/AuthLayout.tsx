import { Outlet } from "react-router-dom";
import styles from "./AuthLayout.module.css";
export default function AuthLayout() {
  return (
    <div className={styles["box-login"]}>
      {" "}
      <h3 className="text-center">Welcome to Poke Collection</h3>
      <Outlet />
    </div>
  );
}
