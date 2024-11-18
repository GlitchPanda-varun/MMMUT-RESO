"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Image from "next/image";

export default function TNavbar() {
  return (
    <nav className="bg-gray-900 shadow w-full rounded-md px-8 mt-10 flex justify-center">
      <div className="md:h-16 h-28 mx-auto md:px-4 container flex items-center justify-between flex-wrap md:flex-nowrap">
        <div className="text-indigo-500 md:order-1 flex items-center">
          <h1 className="text-3xl font-bold">Our Team</h1>
        </div>
      </div>
    </nav>
  );
}
