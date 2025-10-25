import React from "react";

import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Rss,
} from "lucide-react";

const Footer = () => {
  const footerLinks = [
    {
      title: "Company ",

      links: ["Home", "Contact us", "About us", "Get started"],
    },
    {
      title: "Services",
      links: ["App design", "Web design", "Logo design", "Banner design"],
    },
    {
      title: "Account",
      links: ["Profile", "My account", "Preferences", "Purchase"],
    },
    {
      title: "Courses",
      links: [
        "Sustains life",
        "Maintains biodiversity:",
        "Pollution",
        "Loss of biodiversity",
      ],
    },
  ];

  const socialIcons = [
    { icon: Facebook, color: "bg-blue-600", link: "#" },
    { icon: Twitter, color: "bg-sky-400", link: "#" },
    { icon: Instagram, color: "bg-pink-600", link: "#" },
    { icon: Linkedin, color: "bg-blue-800", link: "#" },
    { icon: Youtube, color: "bg-red-600", link: "#" },
  ];

  return (
    <footer className="bg-[#24263b] text-white pt-10 sm:pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-8 border-b border-[#3c3e59] flex flex-col md:flex-row justify-between items-start">
          <div className="flex items-center mb-6 md:mb-0">
            <span className="text-2xl text-green-400 font-bold">
              GreenNest{" "}
            </span>
          </div>

          <div className="flex space-x-3 mb-6 md:mb-0">
            {socialIcons.map((item, index) => {
              const Icon = item.icon;
              return (
                <a
                  key={index}
                  href={item.link}
                  className={`w-8 h-8 flex items-center justify-center rounded-full ${item.color} transition-transform hover:scale-110`}
                  aria-label={item.icon.displayName}
                >
                  <Icon className="w-4 h-4 text-white" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 py-10">
          {footerLinks.map((column, colIndex) => (
            <div key={colIndex} className="col-span-1 md:col-span-1">
              <h4 className="text-lg text-green-400  font-bold border-b border-purple-500 pb-1 mb-4 inline-block">
                {column.title}
              </h4>
              <ul className="space-y-2 text-sm text-gray-300">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="hover:text-white text-green-400  transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-2">
            <h4 className="text-lg font-bold border-b text-green-400  border-purple-500 pb-1 mb-4 inline-block">
              Follow
            </h4>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full p-3 rounded-md border-2 text-green-400  border-gray-600 bg-[#3c3e59] text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none"
              />
              <button
                type="submit"
                className="w-full text-1xl font-bold p-3 rounded-md bg-[#c7c1da] text-gray-900 font-semibold hover:bg-[#aba5c7] transition-colors"
              >
                Green<span className="text-green-400 "> Ne</span>st
                <br />
                👉🏼
                <span className="text-green-500">follow</span>
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-[#3c3e59] py-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
          <p className="mb-2 md:mb-0 text-green-400 ">
            Copyright &copy; 2025 All rights reserved. and Thanks for visted my
            wev site for <em>Tufayel</em>
            <h2 className="text-2xl md:text-1xl">
              GreenNest: Your Indoor Oasis. Shop, Care, Thrive.
            </h2>
          </p>
          <div className="space-x-4 text-green-400 ">
            <a href="#" className="hover:text-white transition-colors">
              Privacy policy
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors text-green-400 "
            >
              Terms & condition
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
