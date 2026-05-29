import { useLocation, useNavigate } from "react-router-dom"
import { sideNav } from "../constants/Dashboard";
import { FaRegCircleUser } from "react-icons/fa6";
import { useState } from "react";
import { LuLogOut, LuSparkles } from "react-icons/lu";
import { FaAngleDoubleLeft } from "react-icons/fa";
import { RiMenu2Fill } from "react-icons/ri";

function DashboardNavbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const [openSideNav, setOpenSideNav] = useState(false);
    const heading = sideNav.find((sideNavItem, index) => sideNavItem.path === location.pathname);

    return (
        <nav className="sticky top-0 z-10 bg-[#fdfdfd] border-b border-gray-300 px-2 sm:px-6 py-4 flex justify-between items-center">
            {openSideNav &&
                (
                    <div className="fixed inset-0 transition-opacity duration-300 bg-black/20 bg-opacity-50 z-10"
                        onClick={() => setOpenSideNav(false)}>
                    </div>
                )}
            <aside className={`fixed top-0 left-0 h-screen w-60 bg-white text-neutral-700 shadow-lg z-10 p-4 transition-transform duration-300 ease-in-out ${openSideNav ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-between my-5">
                    <div className="flex items-center gap-2">
                        <div className="w-9 h-9 p-2 rounded-md shrink-0 bg-linear-to-br from-blue-700 via-blue-700/70 to-blue-700 flex items-center justify-center">
                            <svg fill="none" height="48" viewBox="0 0 37 48" width="37" xmlns="http://www.w3.org/2000/svg"><path clipRule="evenodd" d="m12.8841 4.30945-6.8842 3.97574 6.8891 3.97661 6.8862-3.97575zm8.8919 7.44025-6.887 3.9762-.0007 7.9532 6.8877-3.9771zm2 11.4164-6.8879 3.9772 6.8889 3.9765 6.8871-3.9763zm8.8879 7.4416-6.8868 3.9761v7.9522l6.8868-3.9761zm-10.8868 11.9287v-7.9525l-6.8891-3.9766v7.9525zm-10.8888-18.8569-6.8883-3.9775v-7.9526l6.889 3.9765zm-.0003 4.6187-9.38814-5.4209c-.928127-.5359-1.49986-1.5262-1.49986-2.598v-11.99368c0-.71444.381106-1.37463.999789-1.73193l10.383811-5.996798c.9281-.5359626 2.0716-.5361538 2.9998-.000505l10.3922 5.996973c.619.3572 1.0004 1.01758 1.0004 1.73226v11.41638l9.888 5.7096c.6188.3573.9999 1.0175.9999 1.732v11.9937c0 1.0718-.5718 2.0621-1.5 2.598l-10.3868 5.9969c-.6187.3572-1.381.3572-1.9998.0001l-10.3891-5.9969c-.9283-.5358-1.5002-1.5263-1.5002-2.5982z" fill="#fff" fillRule="evenodd" /></svg>
                        </div>
                        <h1
                            className="text-md sm:text-xl transition-all duration-300 font-medium text-neutral-800 tracking-tight"
                        >
                            Vexa
                        </h1>
                    </div>
                    <FaAngleDoubleLeft onClick={() => setOpenSideNav(false)} />
                </div>
                <ul className="list-none space-y-1 mt-14">
                    {
                        sideNav.map((sideNavItem, index) => {
                            const Icon = sideNavItem.icon;
                            return (
                                <li
                                    key={index}
                                    onClick={() => { navigate(`${sideNavItem.path}`); setOpenSideNav(false); }}
                                    className={`${location.pathname === `${sideNavItem.path}` ? 'bg-blue-500/15 text-blue-500 font-semibold' : 'hover:bg-black/5'} flex items-center gap-2 cursor-pointer p-2 rounded-md`}>
                                    <Icon /> {sideNavItem.title}
                                </li>
                            )
                        })
                    }
                    <li
                        className="flex items-center gap-2 cursor-pointer p-1 text-red-500 font-medium">
                        <LuLogOut /> Logout</li>
                </ul>
            </aside>
            <div className="flex items-center gap-3 sm:gap-5">
                <RiMenu2Fill onClick={() => setOpenSideNav(true)} className="size-5 block md:hidden" />
                <h1 className="text-lg sm:text-xl font-medium text-neutral-700">{heading.title}</h1>
            </div>
            <div className="flex items-center gap-1 sm:gap-3">
                <FaRegCircleUser className="size-5 sm:size-8" />
                <p className="text-xs sm:text-sm font-medium text-neutral-600">John Doe</p>
            </div>
        </nav>
    )
}

export default DashboardNavbar