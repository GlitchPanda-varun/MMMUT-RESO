"use client";

import React, { useState, useEffect } from "react";
import Hero from "./Hero";

export default function ClientHero() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const loggedInStatus = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedInStatus);
  }, []);

  if (!isLoggedIn) return null;

  return <Hero />;
}
