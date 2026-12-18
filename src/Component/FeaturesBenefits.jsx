
import {
  MonitorSmartphone,
  Palette,
  Zap,
  Globe,
  MousePointerClick,
  Code2,
} from "lucide-react";

export default function FeaturesBenefits(){
  return (
    <section className="py-20 md:py-28 ">
      <div className="mx-auto max-w-7xl px-5 md:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-cyan-50 px-5 py-2 text-sm font-medium text-cyan-600">
            Why Work With Me
          </span>

          <h2 className="mb-4 text-3xl font-bold text-gray-950 md:text-4xl">
            Features & Benefits
          </h2>

          <p className="text-base leading-7 text-gray-600 md:text-lg">
            I focus on building websites that are not only visually
            appealing but also fast, accessible, and easy to use.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 gap-9 md:grid-cols-2 lg:grid-cols-3">

          {/* 01 - Responsive Design */}
          <div className="group rounded-xl rounded-tr-full shadow-2xl hover:-translate-y-5 bg-white p-6 transition-all duration-300 hover:border-cyan-300 hover:shadow-lg hover:shadow-cyan-900/5 md:p-7">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-teal-700 transition-colors duration-300 group-hover:bg-cyan-400">
              <MonitorSmartphone size={24} strokeWidth={1.8} />
            </div>

            <h3 className="mb-3 text-lg font-bold text-gray-950">
              Responsive Design
            </h3>

            <p className="text-sm leading-7 text-gray-600">
              Seamless experiences across mobile, tablet, and desktop devices.
            </p>

            <div className="mt-6 border-t border-gray-100 pt-4">
              <span className="text-sm font-semibold tracking-wider text-cyan-600">
                01 / FEATURE
              </span>
            </div>
          </div>

          {/* 02 - Modern UI/UX */}
          <div className="group rounded-xl rounded-tr-full shadow-2xl hover:-translate-y-5 bg-white p-6 transition-all duration-300 hover:border-cyan-300 hover:shadow-lg hover:shadow-cyan-900/5 md:p-7">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-teal-700 transition-colors duration-300 group-hover:bg-cyan-400">
              <Palette size={24} strokeWidth={1.8} />
            </div>

            <h3 className="mb-3 text-lg font-bold text-gray-950">
              Modern UI/UX
            </h3>

            <p className="text-sm leading-7 text-gray-600">
              Clean, attractive, and user-friendly interfaces designed with users in mind.
            </p>

            <div className="mt-6 border-t border-gray-100 pt-4">
              <span className="text-sm font-semibold tracking-wider text-cyan-600">
                02 / FEATURE
              </span>
            </div>
          </div>

          {/* 03 - Fast Performance */}
          <div className="group rounded-xl rounded-tr-full shadow-2xl hover:-translate-y-5  bg-white p-6 transition-all duration-300 hover:border-cyan-300 hover:shadow-lg hover:shadow-cyan-900/5 md:p-7">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-teal-700 transition-colors duration-300 group-hover:bg-cyan-400">
              <Zap size={24} strokeWidth={1.8} />
            </div>

            <h3 className="mb-3 text-lg font-bold text-gray-950">
              Fast Performance
            </h3>

            <p className="text-sm leading-7 text-gray-600">
              Optimized frontend for faster loading and smooth interactions.
            </p>

            <div className="mt-6 border-t border-gray-100 pt-4">
              <span className="text-sm font-semibold tracking-wider text-cyan-600">
                03 / FEATURE
              </span>
            </div>
          </div>

          {/* 04 - Cross-Browser Compatibility */}
          <div className="group rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 shadow-2xl hover:-translate-y-5 rounded-tr-full hover:border-cyan-300 hover:shadow-lg hover:shadow-cyan-900/5 md:p-7">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-teal-700 transition-colors duration-300 group-hover:bg-cyan-400">
              <Globe size={24} strokeWidth={1.8} />
            </div>

            <h3 className="mb-3 text-lg font-bold text-gray-950">
              Cross-Browser Compatibility
            </h3>

            <p className="text-sm leading-7 text-gray-600">
              Consistent experiences across modern web browsers.
            </p>

            <div className="mt-6 border-t border-gray-100 pt-4">
              <span className="text-sm font-semibold tracking-wider text-cyan-600">
                04 / FEATURE
              </span>
            </div>
          </div>

          {/* 05 - Interactive Elements */}
          <div className="group rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 shadow-2xl hover:-translate-y-5 rounded-tr-full hover:border-cyan-300 hover:shadow-lg hover:shadow-cyan-900/5 md:p-7">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-teal-700 transition-colors duration-300 group-hover:bg-cyan-400">
              <MousePointerClick size={24} strokeWidth={1.8} />
            </div>

            <h3 className="mb-3 text-lg font-bold text-gray-950">
              Interactive Elements
            </h3>

            <p className="text-sm leading-7 text-gray-600">
              Engaging buttons, menus, forms, and smooth animations.
            </p>

            <div className="mt-6 border-t border-gray-100 pt-4">
              <span className="text-sm font-semibold tracking-wider text-cyan-600">
                05 / FEATURE
              </span>
            </div>
          </div>

          {/* 06 - Maintainable Code */}
          <div className="group rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 shadow-2xl hover:-translate-y-5 rounded-tr-full hover:border-cyan-300 hover:shadow-lg hover:shadow-cyan-900/5 md:p-7">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-teal-700 transition-colors duration-300 group-hover:bg-cyan-400">
              <Code2 size={24} strokeWidth={1.8} />
            </div>

            <h3 className="mb-3 text-lg font-bold text-gray-950">
              Maintainable Code
            </h3>

            <p className="text-sm leading-7 text-gray-600">
              Organized, reusable, and easy-to-maintain code.
            </p>

            <div className="mt-6 border-t border-gray-100 pt-4">
              <span className="text-sm font-semibold tracking-wider text-cyan-600">
                06 / FEATURE
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
