"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Feedback from "./Feedback";
import Modal from "./Modal";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

function Footer() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const socialLinks = [
    {
      name: "Facebook",
      icon: FaFacebookF,
      href: "#",
    },
    {
      name: "Twitter",
      icon: FaTwitter,
      href: "#",
    },
    {
      name: "Instagram",
      icon: FaInstagram,
      href: "https://www.instagram.com/mmmut.xyz/",
    },
    {
      name: "LinkedIn",
      icon: FaLinkedinIn,
      href: "https://www.linkedin.com/company/mmmut/?viewAsMember=true",
    },
    {
      name: "GitHub",
      icon: FaGithub,
      href: "https://github.com/mmmutreso",
    },
  ];

  const footerLinks = [
    {
      title: "About",
      links: [
        { name: "Our Story", href: "#" },
        { name: "Team", href: "/teams" },
        { name: "Careers", href: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "PYQs", href: "/pyqs" },
        { name: "Notes", href: "/notes" },
        { name: "Syllabus", href: "/syllabus" },
        { name: "Assignments", href: "/assignments" },
      ],
    },
    {
      title: "Support",
      links: [
        {
          name: "Help Center",
          href: "https://chat.whatsapp.com/H9wGIrHpIWH3z23cxcBbsJ",
        },
        { name: "Terms of Service", href: "https://bit.ly/3ZGod40" },
        { name: "Privacy Policy", href: "https://bit.ly/3ZGod40" },
      ],
    },
    {
      title: "Contact",
      links: [
        { name: "Feedback", href: "/feedback" },
        {
          name: "Support",
          href: "https://chat.whatsapp.com/H9wGIrHpIWH3z23cxcBbsJ",
        },
        {
          name: "Samagra App",
          href: "https://play.google.com/store/apps/details?id=com.indigle.samagra",
        },
      ],
    },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row lg:justify-between gap-12">
          {/* Left Side - Logo and Description */}
          <div className="lg:w-1/3">
            <div className="flex items-center space-x-3 mb-6">
              <Image
                src="https://i.postimg.cc/RCQ13sHY/MMMUT-LOGO-IFK-WHICH-ONE-copy-total-white-removebg-p.png"
                alt="MMMUT RESO Logo"
                width={80}
                height={80}
                className="w-auto h-12"
              />
              <h2 className="text-2xl font-bold text-white">MMMUT RESO</h2>
            </div>
            <p className="text-gray-400 mb-8 max-w-md">
              Empowering MMMUT students with comprehensive educational
              resources, study materials, and career opportunities.
            </p>
            <div className="flex space-x-4 mb-8 lg:mb-0">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Side - Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:w-2/3">
            {footerLinks.map((section) => (
              <div key={section.title} className="col-span-1">
                <h3 className="text-white font-semibold mb-4">{section.title}</h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="text-sm text-gray-400">
              © {new Date().getFullYear()} MMMUT RESO. All rights reserved.
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-gray-400">
              <Link
                href="/terms"
                className="hover:text-white transition-colors duration-200"
              >
                Terms
              </Link>
              <Link
                href="/privacy"
                className="hover:text-white transition-colors duration-200"
              >
                Privacy
              </Link>
              <Link
                href="/cookies"
                className="hover:text-white transition-colors duration-200"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Feedback Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <Feedback onClose={() => setIsModalOpen(false)} />
      </Modal>
    </footer>
  );
}

export default Footer;
