import { Menu, X } from "lucide-react";
import React, { useState } from "react";
import Link from "./Link";
// give me a array of objects with id, url, name for 4 nav items
const navItems = [
  {
    id: 1,
    url: "/home",
    name: "Home",
  },
  {
    id: 2,
    url: "/about",
    name: "About",
  },
  {
    id: 3,
    url: "/services",
    name: "Services",
  },
  {
    id: 4,
    url: "/contact",
    name: "Contact",
  },
];
const links = navItems.map((item) => <Link key={item.id} item={item} />);

const NavBar = () => {
  const [menu, setMenu] = useState(false);

  // const handleMenu = () => {
  //   setMenu(!menu);
  // };
  return (
    <>
      <nav className="flex justify-between items-center p-4">
        <div className="flex gap-2">
          <div
            onClick={() => setMenu(!menu)}
            className=" cursor-pointer "
          >
            <span className="md:hidden">{menu ? <X /> : <Menu />}</span>
          </div>
          <ul
            className={`md:hidden absolute ${menu ? "left-0" : "-left-40"} top-12 border border-gray-500 duration-500 space-y-2 rounded-lg`}
          >
            {links}
          </ul>
          <h3>Logo</h3>
        </div>
        <ul className="hidden md:flex gap-10">{links}</ul>
        <button>Sign up</button>
      </nav>
      {/* <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a>Item 1</a>
              </li>
              <li>
                <a>Parent</a>
                <ul className="p-2">
                  <li>
                    <a>Submenu 1</a>
                  </li>
                  <li>
                    <a>Submenu 2</a>
                  </li>
                </ul>
              </li>
              <li>
                <a>Item 3</a>
              </li>
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">daisyUI</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <a>Item 1</a>
            </li>
            <li>
              <details>
                <summary>Parent</summary>
                <ul className="p-2 bg-base-100 w-40 z-1">
                  <li>
                    <a>Submenu 1</a>
                  </li>
                  <li>
                    <a>Submenu 2</a>
                  </li>
                </ul>
              </details>
            </li>
            <li>
              <a>Item 3</a>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <a className="btn">Button</a>
        </div>
      </div> */}
    </>
  );
};

export default NavBar;
