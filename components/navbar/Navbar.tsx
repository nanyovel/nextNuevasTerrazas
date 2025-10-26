import Link from "next/link";
import React from "react";
import { HomeIcon } from "@primer/octicons-react";
import { ActiveLink } from "../active-link/ActiveLink";

const navItems = [
  { path: "/about", nombre: "About" },
  { path: "/princing", nombre: "Princing" },
  { path: "/contact", nombre: "Contacto" },
];

export const NavBar = () => {
  return (
    <nav className="flex bg-blue-800 bg-opacity-30 p-2 m-2 rounded text-white">
      <Link href={"/"} className="flex gap-1 items-center">
        <HomeIcon size={16} className="mr-2" />
        <span>Home</span>
      </Link>
      <div className="flex flex-1"></div>
      {navItems.map((nav) => (
        <ActiveLink key={nav.path} path={nav.path} text={nav.nombre} />
      ))}
    </nav>
  );
};
