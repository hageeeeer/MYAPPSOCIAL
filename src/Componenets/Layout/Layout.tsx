import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";

export default function Layout() {
  const { pathname } = useLocation();
  return (
    <>
      <Navbar />
      {/^\/profile(\/.*)?$/.test(pathname) && <Outlet></Outlet>}

    </>
  )
}
