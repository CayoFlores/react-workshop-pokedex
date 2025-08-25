import { NavLink, Outlet } from "react-router-dom";
import styles from "./AppLayout.module.css";
import { PokemonProvider } from "../../context/Pokemon";
export default function AppLayout() {
  return (
    <div className={styles["box-app"]}>
      <main className={styles["content"]}>
        <PokemonProvider>
          {" "}
          <Outlet />
        </PokemonProvider>
      </main>
      <nav className={styles["bottom-nav"]}>
        <NavLink
          to="/profile"
          className={({ isActive }) => (isActive ? styles.active : "")}
        >
          <svg
            width="50"
            height="50"
            viewBox="0 0 50 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clipPath="url(#clip0_2584_11)">
              <path
                d="M41.6667 45.8333H8.33337V41.6667C8.33337 38.904 9.43084 36.2545 11.3843 34.301C13.3378 32.3475 15.9874 31.25 18.75 31.25H31.25C34.0127 31.25 36.6622 32.3475 38.6157 34.301C40.5692 36.2545 41.6667 38.904 41.6667 41.6667V45.8333ZM25 27.0833C23.3585 27.0833 21.7331 26.76 20.2165 26.1318C18.6999 25.5037 17.3219 24.5829 16.1612 23.4222C15.0005 22.2614 14.0797 20.8835 13.4515 19.3669C12.8234 17.8503 12.5 16.2249 12.5 14.5833C12.5 12.9418 12.8234 11.3164 13.4515 9.7998C14.0797 8.28323 15.0005 6.90524 16.1612 5.74451C17.3219 4.58378 18.6999 3.66303 20.2165 3.03485C21.7331 2.40667 23.3585 2.08334 25 2.08334C28.3152 2.08334 31.4947 3.4003 33.8389 5.74451C36.1831 8.08871 37.5 11.2681 37.5 14.5833C37.5 17.8986 36.1831 21.078 33.8389 23.4222C31.4947 25.7664 28.3152 27.0833 25 27.0833Z"
                fill="#E0E0E0"
              />
            </g>
            <defs>
              <clipPath id="clip0_2584_11">
                <rect width="50" height="50" fill="white" />
              </clipPath>
            </defs>
          </svg>
        </NavLink>

        <NavLink
          to="/search"
          className={({ isActive }) => (isActive ? styles.active : "")}
        >
          <svg
            width="50"
            height="50"
            viewBox="0 0 50 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clipPath="url(#clip0_2585_14)">
              <path
                d="M37.5645 34.6187L46.4875 43.5396L43.5395 46.4875L34.6187 37.5646C31.2994 40.2254 27.1708 41.6727 22.9166 41.6667C12.5666 41.6667 4.16663 33.2667 4.16663 22.9167C4.16663 12.5667 12.5666 4.16666 22.9166 4.16666C33.2666 4.16666 41.6666 12.5667 41.6666 22.9167C41.6727 27.1708 40.2254 31.2994 37.5645 34.6187Z"
                fill="#E0E0E0"
              />
            </g>
            <defs>
              <clipPath id="clip0_2585_14">
                <rect width="50" height="50" fill="white" />
              </clipPath>
            </defs>
          </svg>
        </NavLink>

        <NavLink
          to="/favorites"
          className={({ isActive }) => (isActive ? styles.active : "")}
        >
          <svg
            width="50"
            height="50"
            viewBox="0 0 50 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clipPath="url(#clip0_2585_18)">
              <path
                d="M25 38.0417L10.3062 46.2667L13.5875 29.75L1.2229 18.3167L17.9458 16.3333L25 1.04166L32.0542 16.3333L48.7771 18.3167L36.4125 29.75L39.6937 46.2667L25 38.0417Z"
                fill="#E0E0E0"
              />
            </g>
            <defs>
              <clipPath id="clip0_2585_18">
                <rect width="50" height="50" fill="white" />
              </clipPath>
            </defs>
          </svg>
        </NavLink>
      </nav>
    </div>
  );
}
