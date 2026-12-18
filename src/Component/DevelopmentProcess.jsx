import {
  ArrowDownRight,
  ClipboardList,
  Code2,
  Rocket,
  Search,
  Send,
  TestTube,
} from "lucide-react";
import { Link } from "react-router-dom";
// import ContactPage from "/Component/ContactPage";

export default function DevelopmentProcess() {
  return (
    <section className=" py-4 md:py-7">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Section Heading */}
        <div className="mb-16 flex flex-col gap-5 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500 shadow-2xl bg-cyan-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-teal-700">
              <span className="h-2 w-2 rounded-full bg-cyan-500"></span>
              My Workflow
            </span>

            <h2 className="text-3xl font-bold tracking-tight text-gray-950 md:text-5xl">
              From Idea to
              <span className="text-cyan-500"> Reality.</span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-gray-500 md:text-lg">
              Every successful project starts with a clear process. Here's how I
              turn your ideas into functional, user-friendly digital
              experiences.
            </p>
          </div>

          <div className="flex items-center gap-3 text-sm font-medium text-gray-500">
            <span className="h-px w-10 bg-cyan-400"></span>
            05 Steps to Completion
          </div>
        </div>

        {/* Process Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* Step 01 */}
          <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl hover:shadow-gray-900/5 md:p-8">
            <div className="mb-8 flex items-center justify-between">
              <span className="text-5xl font-bold tracking-tighter text-gray-100 transition-colors duration-300 group-hover:text-cyan-100">
                01
              </span>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-teal-700 transition-all duration-300 group-hover:bg-teal-700 group-hover:text-white">
                <Search size={23} strokeWidth={1.8} />
              </div>
            </div>

            <h3 className="mb-3 text-xl font-bold text-gray-950">
              Discovery & Requirements
            </h3>

            <p className="text-sm leading-7 text-gray-500">
              Understand your idea, business goals, target audience, and project
              requirements to establish a clear direction.
            </p>

            <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                Initial Discussion
              </span>
              <ArrowDownRight
                size={18}
                className="text-cyan-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
              />
            </div>
          </div>

          {/* Step 02 */}
          <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl hover:shadow-gray-900/5 md:p-8">
            <div className="mb-8 flex items-center justify-between">
              <span className="text-5xl font-bold tracking-tighter text-gray-100 transition-colors duration-300 group-hover:text-cyan-100">
                02
              </span>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-teal-700 transition-all duration-300 group-hover:bg-teal-700 group-hover:text-white">
                <ClipboardList size={23} strokeWidth={1.8} />
              </div>
            </div>

            <h3 className="mb-3 text-xl font-bold text-gray-950">
              Planning & Design
            </h3>

            <p className="text-sm leading-7 text-gray-500">
              Organize the project structure, plan the layout, and design an
              intuitive interface that aligns with your goals.
            </p>

            <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                Structure & Visuals
              </span>
              <ArrowDownRight
                size={18}
                className="text-cyan-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
              />
            </div>
          </div>

          {/* Step 03 */}
          <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl hover:shadow-gray-900/5 md:p-8">
            <div className="mb-8 flex items-center justify-between">
              <span className="text-5xl font-bold tracking-tighter text-gray-100 transition-colors duration-300 group-hover:text-cyan-100">
                03
              </span>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-teal-700 transition-all duration-300 group-hover:bg-teal-700 group-hover:text-white">
                <Code2 size={23} strokeWidth={1.8} />
              </div>
            </div>

            <h3 className="mb-3 text-xl font-bold text-gray-950">
              Development
            </h3>

            <p className="text-sm leading-7 text-gray-500">
              Bring the design to life using suitable technologies, clean code,
              and reusable components to build the actual website.
            </p>

            <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                Building & Coding
              </span>
              <ArrowDownRight
                size={18}
                className="text-cyan-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
              />
            </div>
          </div>

          {/* Step 04 */}
          <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl hover:shadow-gray-900/5 md:p-8">
            <div className="mb-8 flex items-center justify-between">
              <span className="text-5xl font-bold tracking-tighter text-gray-100 transition-colors duration-300 group-hover:text-cyan-100">
                04
              </span>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-teal-700 transition-all duration-300 group-hover:bg-teal-700 group-hover:text-white">
                <TestTube size={23} strokeWidth={1.8} />
              </div>
            </div>

            <h3 className="mb-3 text-xl font-bold text-gray-950">
              Testing & Refinement
            </h3>

            <p className="text-sm leading-7 text-gray-500">
              Check functionality, responsiveness, and browser compatibility,
              then refine the experience to ensure everything works properly.
            </p>

            <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                Quality Assurance
              </span>
              <ArrowDownRight
                size={18}
                className="text-cyan-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
              />
            </div>
          </div>

          {/* Step 05 */}
          <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl hover:shadow-gray-900/5 md:p-8">
            <div className="mb-8 flex items-center justify-between">
              <span className="text-5xl font-bold tracking-tighter text-gray-100 transition-colors duration-300 group-hover:text-cyan-100">
                05
              </span>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-teal-700 transition-all duration-300 group-hover:bg-teal-700 group-hover:text-white">
                <Rocket size={23} strokeWidth={1.8} />
              </div>
            </div>

            <h3 className="mb-3 text-xl font-bold text-gray-950">
              Delivery & Launch
            </h3>

            <p className="text-sm leading-7 text-gray-500">
              Present the completed project, deliver the agreed files and
              assets, and prepare it for launch when included in the project.
            </p>

            <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                Final Delivery
              </span>
              <ArrowDownRight
                size={18}
                className="text-cyan-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
              />
            </div>
          </div>

          {/* Closing Message */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-cyan-500 p-7 text-white md:p-8">
            <div>
              <span className="mb-6 inline-flex rounded-lg bg-white/10 p-3 text-cyan-200">
                <Rocket size={25} />
              </span>

              <h3 className="mb-3 text-2xl font-bold leading-snug">
                Ready to bring your idea to life?
              </h3>

              <p className="text-sm leading-7 text-teal-100">
                Let's work together to create something meaningful, functional,
                and built around your goals.
              </p>
            </div>

            <div className="mt-8">
              <Link to='/Pages/ContactPage'  className="group h-10 w-50 hover:scale-105 duration-500 items-center bg-cyan-700 text-white outline outline-cyan-900 flex gap-2 duration-500 text-nowrap px-6 py-3 rounded-xl font-bold text-md ">
                Contact Me
                <Send size={17} />
              </Link>
            </div>

            <div className="pointer-events-none absolute -bottom-16 -right-12 h-48 w-48 rounded-full border-[30px] border-white/5"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
