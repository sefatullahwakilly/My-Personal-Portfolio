import { Layout, LayoutDashboard } from "lucide-react";
import { FaMobile } from "react-icons/fa";
import { SiApplenews, SiDevbox, SiOnlyoffice } from "react-icons/si";
import { Link, Outlet } from "react-router-dom";

export default function ServicesDropdown(){

    return(
        <>
            <div className="absolute opacity-0 top-full scale-y-0 group-hover:scale-y-100 group-hover:opacity-100
                origin-top duration-500 text-nowrap mt-2 p-7 rounded-xl shadow-2xl bg-white border space-y-3">
                <p className="text-md font-semibold  border-b my-3 flex gap-4 items-center text-black">
                    <Layout size={18} className="text-cyan-700"/>
                    View all services
                </p>
                <Link to={'/Pages/WebDev'} className="text-md font-semibold flex gap-4 items-center text-black">
                    <SiDevbox size={18} className="text-cyan-700"/>
                    Web Development
                </Link>
                <Link to={'/Pages/WebDesign'} className="text-md font-semibold flex gap-4 items-center text-black">
                    <LayoutDashboard size={18} className="text-cyan-700"/>
                    Web Design
                </Link>
                <Link to={'/ResponsiveNavbar/DesktopApps'} className="text-md font-semibold flex gap-4 items-center text-black">
                    <SiApplenews size={18} className="text-cyan-700"/>
                    Desktop Apps
                </Link>
                <Link to={'/ResponsiveNavbar/MobileApps'} className="text-md font-semibold flex gap-4 items-center text-black">
                    <FaMobile size={18} className="text-cyan-700"/>
                    Mobile Apps
                </Link>
                <Link to={'/ResponsiveNavbar/MSExpert'} className="text-md font-semibold flex gap-4 items-center text-black">
                    <SiOnlyoffice size={18} className="text-cyan-700"/>
                    MS Expert
                </Link>
                </div>
                <div>
                    <Outlet/>
                </div>

        </>
    )
}