"use client";
import React, { useState } from "react";

import Link from "next/link";
import Feedback from "./Feedback";
import Modal from "./Modal";

function Footer() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex items-end w-full bg-gray-900 bg-opacity-50 backdrop-blur-lg border border-white border-opacity-20">
      <footer className="w-full text-white body-font">
        <div className="container flex flex-col flex-wrap items-center justify-center px-5 py-24 mx-auto md:flex-row md:flex-no-wrap">
          <div className="flex-shrink-0 w-64 text-center md:text-left md:ml-auto">
            <a className="flex items-center justify-center font-medium text-white title-font md:justify-start">
              <img
                src="https://i.postimg.cc/RCQ13sHY/MMMUT-LOGO-IFK-WHICH-ONE-copy-total-white-removebg-p.png"
                className="lazy max-w-[30%] h-[20%]"
                alt="Responsive Image"
              />
            </a>
            <p className="mt-2 text-sm text-gray-400">MMMUT XYZ</p>
            <div className="mt-4">
              <span className="inline-flex justify-center mt-2 sm:ml-auto sm:mt-0 sm:justify-start">
                <a className="text-gray-400 cursor-pointer hover:text-white">
                  <svg
                    fill="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
                  </svg>
                </a>
                <a className="ml-3 text-gray-400 cursor-pointer hover:text-white">
                  <svg
                    fill="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/mmmut.xyz/"
                  className="ml-3 text-gray-400 cursor-pointer hover:text-white"
                >
                  <svg
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                  >
                    <rect
                      width="20"
                      height="20"
                      x="2"
                      y="2"
                      rx="5"
                      ry="5"
                    ></rect>
                    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"></path>
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/company/mmmut/?viewAsMember=true"
                  className="ml-3 text-gray-400 cursor-pointer hover:text-white"
                >
                  <svg
                    fill="currentColor"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="0"
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="none"
                      d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"
                    ></path>
                    <circle cx="4" cy="4" r="2" stroke="none"></circle>
                  </svg>
                </a>
              </span>
            </div>
          </div>
          <div className="flex flex-wrap flex-grow mt-10 -mb-10 text-center md:pl-20 md:mt-0 md:text-left">
            <div className="w-full px-4 lg:w-1/4 md:w-1/2">
              <h2 className="mb-3 text-sm font-medium tracking-widest text-white uppercase title-font">
                About
              </h2>
              <nav className="mb-10 list-none">
                <li className="mt-3">
                  <a className="text-gray-400 cursor-pointer hover:text-white">
                    Company
                  </a>
                </li>
                <li className="mt-3">
                  <a className="text-gray-400 cursor-pointer hover:text-white">
                    Careers
                  </a>
                </li>
              </nav>
            </div>
            <div className="w-full px-4 lg:w-1/4 md:w-1/2">
              <h2 className="mb-3 text-sm font-medium tracking-widest text-white uppercase title-font">
                Support
              </h2>
              <nav className="mb-10 list-none">
                <li className="mt-3">
                  <a
                    href="https://chat.whatsapp.com/H9wGIrHpIWH3z23cxcBbsJ"
                    className="text-gray-400 cursor-pointer hover:text-white"
                  >
                    Contact Support
                  </a>
                </li>
                <li className="mt-3">
                  <a className="text-gray-400 cursor-pointer hover:text-white">
                    Help Resources
                  </a>
                </li>
              </nav>
            </div>
            <div className="w-full px-4 lg:w-1/4 md:w-1/2">
              <h2 className="mb-3 text-sm font-medium tracking-widest text-white uppercase title-font">
                Platform
              </h2>
              <nav className="mb-10 list-none">
                <li className="mt-3">
                  <a
                    target="blank"
                    href="https://bit.ly/3ZGod40"
                    className="text-gray-400 cursor-pointer hover:text-white"
                  >
                    Terms &amp; Privacy
                  </a>
                </li>
                <li className="mt-3">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.indigle.samagra&pcampaignid=web_share"
                    className="text-gray-400 cursor-pointer hover:text-white"
                  >
                    Samagra
                  </a>
                </li>
              </nav>
            </div>
            <div className="w-full px-4 lg:w-1/4 md:w-1/2">
              <h2 className="mb-3 text-sm font-medium tracking-widest text-white uppercase title-font">
                Contact
              </h2>
              <nav className="mb-10 list-none">
                <li className="mt-3">
                  <Link
                    href="/feedback"
                    className="text-gray-400 cursor-pointer hover:text-white"
                  >
                    Feedback
                  </Link>
                </li>
                <Modal
                  isOpen={isModalOpen}
                  onClose={() => setIsModalOpen(false)}
                >
                  <Feedback onClose={() => setIsModalOpen(false)} />
                </Modal>
                <li className="mt-3">
                  <a className="text-gray-400 cursor-pointer hover:text-white">
                    Request a Quote
                  </a>
                </li>
              </nav>
            </div>
          </div>
        </div>
        <div className="bg-gray-900 bg-opacity-50 backdrop-blur-lg border-t border-white border-opacity-20">
          <div className="container px-5 py-4 mx-auto">
            <p className="text-sm text-white capitalize xl:text-center">
              © 2024 All rights reserved
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Footer;
