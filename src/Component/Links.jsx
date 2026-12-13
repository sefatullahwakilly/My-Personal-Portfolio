// import { Search } from "lucide-react";
// import { NavLink, Outlet } from "react-router-dom";

// export default function Links() {
//   return (
//     <>
//     <section>
//       {/* Projects Buttons and Search Bar */}
//       <section className="px-10 md:px-20 lg:px-30 ">
//         {/* Buttons and Search */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//           <div className="flex flex-col md:flex-row gap-5">
//             <NavLink
//               to="/Portfolio/AllProjects" end
//               className={({ isActive }) =>
//                 `rounded-full bg-linear-to-br from-cyan-300 to-cyan-700 min-w-[100px] px-4 py-3 hover:from-cyan-400 duration-300 text-center font-semibold font-sans ${
//                   isActive ? "ring-2 ring-cyan-500" : ""
//                 }`
//               }
//             >
//               All
//             </NavLink>
//             <NavLink
//               to="/Portfolio/CustomProjects"
//               className={({ isActive }) =>
//                 `rounded-full bg-linear-to-br from-cyan-300 to-cyan-700 w-[220px] px-4 py-3 hover:from-cyan-400 duration-300 text-center font-semibold font-sans ${
//                   isActive ? "ring-2 ring-cyan-500" : ""
//                 }`
//               }
//             >
//               Custom
//             </NavLink>
//             <NavLink
//               to="/Portfolio/DesktopSoftwares"
//               className={({ isActive }) =>
//                 `rounded-full bg-linear-to-br from-cyan-300 to-cyan-700 w-[220px] px-4 py-3 hover:from-cyan-400 duration-300 text-center font-semibold font-sans ${
//                   isActive ? "ring-2 ring-cyan-500" : ""
//                 }`
//               }
//             >
//               Desktop Software
//             </NavLink>
//           </div>
//           <div className="flex justify-end relative gap-5 items-center">
//             <Search className="size-6 absolute right-53 md:right-87" />
//             <input
//               type="text"
//               placeholder="Search by title, client, or description...."
//               className="border p-2 px-4 focus-within:bg-cyan-700 focus-within:text-white rounded-xl w-[250px] md:w-[380px] py-2 text-lg pl-10"
//             />
//           </div>
//         </div>

//       </section>
//     </section>


//         </>
//   );
// }



import { Search } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Links() {
  return (
    <section className="px-10 md:px-20 lg:px-30">

      {/* Buttons and Search */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Project Navigation Buttons */}
        <div className="flex flex-col md:flex-row gap-5">

          <NavLink
            to="/Portfolio"
            end
            className={({ isActive }) =>
              `rounded-full bg-linear-to-br from-cyan-300 to-cyan-700 min-w-[100px] px-4 py-3 hover:from-cyan-400 duration-300 text-center font-semibold font-sans ${
                isActive ? "ring-2 ring-cyan-500" : ""
              }`
            }
          >
            All
          </NavLink>

          <NavLink
            to="/Portfolio/CustomProjects"
            className={({ isActive }) =>
              `rounded-full bg-linear-to-br from-cyan-300 to-cyan-700 w-[220px] px-4 py-3 hover:from-cyan-400 duration-300 text-center font-semibold font-sans ${
                isActive ? "ring-2 ring-cyan-500" : ""
              }`
            }
          >
            Custom
          </NavLink>

          <NavLink
            to="/Portfolio/DesktopSoftwares"
            className={({ isActive }) =>
              `rounded-full bg-linear-to-br from-cyan-300 to-cyan-700 w-[220px] px-4 py-3 hover:from-cyan-400 duration-300 text-center font-semibold font-sans ${
                isActive ? "ring-2 ring-cyan-500" : ""
              }`
            }
          >
            Desktop Software
          </NavLink>

        </div>

        {/* Search Bar */}
        <div className="flex justify-end relative gap-5 items-center">

          <Search className="size-6 absolute right-53 md:right-87" />

          <input
            type="text"
            placeholder="Search by title, client, or description...."
            className="border p-2 px-4 focus-within:bg-cyan-700 focus-within:text-white rounded-xl w-[250px] md:w-[380px] py-2 text-lg pl-10"
          />

        </div>

      </div>
    </section>
  );
}
