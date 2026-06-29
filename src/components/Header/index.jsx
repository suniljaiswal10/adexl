import React from "react";
import { Link } from "react-router-dom";
import Search from "../Search";
import { IconButton, Tooltip } from "@mui/material";
import { MdOutlineShoppingCart } from "react-icons/md";
import Badge from "@mui/material/Badge";
import { styled } from "@mui/material/styles";
import { IoIosGitCompare } from "react-icons/io";
import { FaRegHeart } from "react-icons/fa6";
import Navigation from "./Navigation";

const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    right: -5,
    top: 5,
    border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
    padding: "0 4px",
    fontSize: "10px",
    minWidth: "18px",
    height: "18px",
  },
}));

function Header() {
  return (
    <header>
      {/* <div className="top-strip py-2 border-t-[1px] border-gray-300 border-b-[1px]">
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="bg-gray-50 border-y border-gray-200 py-2">
              <div className="container mx-auto flex justify-end">
                <ul className="flex items-center gap-6 text-sm font-medium text-gray-600">
                  <li>
                    <Link
                      to="/help-center"
                      className="hover:text-blue-600 transition"
                    >
                      Help Center
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/order-tracking"
                      className="hover:text-blue-600 transition"
                    >
                      Order Tracking
                    </Link>
                  </li>
                  <li>
                    <p>9212186000</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      <div className="header py-4 border-b border-gray-200 bg-white shadow-sm">
        <div className="container mx-auto flex items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/">
              <img
                src="/images/logo1.jpg"
                alt="logo"
                className="w-52 h-auto object-contain"
              />
            </Link>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-2xl">
            <Search />
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-6">
            {/* Login/Register */}
            <div className="flex items-center gap-3 text-[15px] font-medium">
              <Link to="/login" className="hover:text-blue-600 transition">
                Login
              </Link>

              <span className="text-gray-300">|</span>

              <Link to="/register" className="hover:text-blue-600 transition">
                Register
              </Link>
            </div>

            {/* Compare */}
            <Tooltip title="Compare">
              <IconButton>
                <StyledBadge badgeContent={4} color="secondary">
                  <IoIosGitCompare size={24} />
                </StyledBadge>
              </IconButton>
            </Tooltip>

            {/* Wishlist */}
            <Tooltip title="Wishlist">
              <IconButton>
                <StyledBadge badgeContent={4} color="secondary">
                  <FaRegHeart size={22} />
                </StyledBadge>
              </IconButton>
            </Tooltip>

            {/* Cart */}
            <Tooltip title="Cart">
              <IconButton>
                <StyledBadge badgeContent={4} color="secondary">
                  <MdOutlineShoppingCart size={25} />
                </StyledBadge>
              </IconButton>
            </Tooltip>
          </div>
        </div>
      </div>
      <div className="Navigation">
        <Navigation />
      </div>
    </header>
  );
}

export default Header;
