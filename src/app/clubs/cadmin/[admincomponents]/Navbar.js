import React from "react";
import Link from "next/link";

const AdminNavbar = () => {
  return (
    <nav className="bg-gray-800 text-white shadow-md py-4 px-8">
      <div className="flex justify-between items-center">
        <div className="text-lg font-bold">
          <Link href="/admin">
            <p className="hover:text-blue-400">Admin Dashboard</p>
          </Link>
        </div>
        <ul className="flex space-x-6">
          <li>
            <Link href="/admin/events">
              <p className="hover:text-blue-400">Manage Events</p>
            </Link>
          </li>
          <li>
            <Link href="/admin/users">
              <p className="hover:text-blue-400">Manage Users</p>
            </Link>
          </li>
          <li>
            <Link href="/admin/clubs">
              <p className="hover:text-blue-400">Manage Clubs</p>
            </Link>
          </li>
          <li>
            <Link href="/admin/settings">
              <p className="hover:text-blue-400">Settings</p>
            </Link>
          </li>
        </ul>
        <div>
          <button className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-md text-sm font-semibold">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;
