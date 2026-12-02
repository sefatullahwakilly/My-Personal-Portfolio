
import React from "react";
import {
  Calculator,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Receipt,
  ArrowRight,
  CheckCircle2,
  Boxes,
  TrendingUp,
  Layers3,
  
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Customer & Supplier Management",
    description:
      "Organize customer and supplier information in one central place.",
  },
  {
    icon: Package,
    title: "Inventory Management",
    description:
      "Manage products, monitor available stock, and keep inventory organized.",
  },
  {
    icon: ShoppingCart,
    title: "Sales Management",
    description:
      "Record sales transactions and track products leaving your inventory.",
  },
  {
    icon: Receipt,
    title: "Purchase Management",
    description:
      "Record purchases and track products entering your inventory.",
  },
  {
    icon: BarChart3,
    title: "Business Overview",
    description:
      "View important business information through a centralized dashboard.",
  },
  {
    icon: Calculator,
    title: "Transaction Management",
    description:
      "Organize everyday business transactions in a structured system.",
  },
];

const technologies = [
  ["React.js", "Frontend interface"],
  ["Tailwind CSS", "Responsive styling"],
  ["Java / Spring Boot", "Backend technology"],
  ["PostgreSQL", "Database technology"],
];

function SectionTitle({ label, title, description }) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <span className="inline-block rounded-full bg-yellow-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-yellow-800">
        {label}
      </span>
      <h2 className="mt-5 text-3xl font-black tracking-tight text-black sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 leading-7 text-gray-500">{description}</p>
    </div>
  );
}

export default function ExhibitionPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2">
            <div className="rounded-xl bg-yellow-400 p-2.5">
              <Calculator size={23} />
            </div>
            <span className="text-2xl font-black tracking-tight">
              Easy<span className="text-yellow-500">Count</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-semibold text-gray-600 md:flex">
            <a href="#about" className="hover:text-yellow-600">About</a>
            <a href="#features" className="hover:text-yellow-600">Features</a>
            <a href="#workflow" className="hover:text-yellow-600">Workflow</a>
            <a href="#technology" className="hover:text-yellow-600">Technology</a>
          </div>

          <a
            href="#contact"
            className="rounded-full bg-black px-5 py-3 text-sm font-bold text-white transition hover:bg-yellow-400 hover:text-black"
          >
            Meet the Project
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-yellow-100 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:py-32">

          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-yellow-200 bg-yellow-50 px-4 py-2 text-sm font-semibold">
              <span className="h-2 w-2 rounded-full bg-yellow-500" />
              University Project Exhibition
            </div>

            <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Manage Your
              <span className="block text-yellow-500">Business</span>
              With Ease.
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-8 text-gray-500">
              Introducing EasyCount — a business management system
              designed to simplify inventory, purchases, sales, and
              everyday business operations through one organized platform.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-7 py-4 font-bold text-black transition hover:bg-yellow-500"
              >
                Explore EasyCount <ArrowRight size={19} />
              </a>

              <a
                href="#about"
                className="rounded-xl border border-gray-200 px-7 py-4 font-bold transition hover:border-black"
              >
                Discover the Project
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-7 text-sm text-gray-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-yellow-500" size={18} />
                Organized Operations
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-yellow-500" size={18} />
                Centralized Management
              </span>
            </div>
          </div>

          {/* Dashboard illustration */}
          <div className="relative">
            <div className="absolute -inset-5 rounded-3xl bg-yellow-100/70 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
                <div>
                  <p className="font-black">EasyCount Dashboard</p>
                  <p className="mt-1 text-xs text-gray-400">
                    Business overview
                  </p>
                </div>
                <div className="rounded-lg bg-yellow-100 p-2">
                  <Calculator size={22} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 p-6">
                {[
                  { title: "Products", icon: Package, color: "bg-yellow-100" },
                  { title: "Sales", icon: ShoppingCart, color: "bg-green-100" },
                  { title: "Purchases", icon: Receipt, color: "bg-blue-100" },
                  { title: "Customers", icon: Users, color: "bg-purple-100" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-gray-100 p-5"
                    >
                      <div className={`mb-4 inline-flex rounded-lg p-3 ${item.color}`}>
                        <Icon size={22} />
                      </div>
                      <p className="font-bold">{item.title}</p>
                      <p className="mt-1 text-xs text-gray-400">
                        Management module
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mx-6 mb-6 rounded-xl bg-black p-5 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">
                    Connected business operations
                  </span>
                  <TrendingUp className="text-yellow-400" />
                </div>
                <div className="mt-5 flex items-end gap-2">
                  {[35, 55, 42, 75, 60, 90, 70, 100].map((height, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t bg-yellow-400"
                      style={{ height: `${height}px` }}
                    />
                  ))}
                </div>
                <p className="mt-3 text-xs text-gray-400">
                  Illustrative dashboard preview
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-gray-50 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionTitle
            label="About EasyCount"
            title="What Is EasyCount?"
            description="A practical software project focused on making business operations more organized and manageable."
          />

          <div className="grid gap-10 md:grid-cols-2">
            <div className="rounded-2xl bg-black p-9 text-white">
              <Boxes className="mb-6 text-yellow-400" size={38} />
              <h3 className="text-2xl font-bold">The Challenge</h3>
              <p className="mt-5 leading-8 text-gray-300">
                Managing products, purchases, sales, and customer
                information across separate records can make daily
                business operations difficult to organize.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-9">
              <Layers3 className="mb-6 text-yellow-500" size={38} />
              <h3 className="text-2xl font-bold">Our Approach</h3>
              <p className="mt-5 leading-8 text-gray-500">
                EasyCount brings essential business management
                activities into a centralized software platform,
                helping users manage their operations in a structured way.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            label="Core Features"
            title="Everything Organized in One Place"
            description="Explore the main modules designed to support everyday business management."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="group rounded-2xl border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-xl"
                >
                  <div className="mb-7 inline-flex rounded-xl bg-yellow-100 p-4 transition group-hover:bg-yellow-400">
                    <Icon size={27} />
                  </div>

                  <span className="text-xs font-bold tracking-widest text-yellow-600">
                    MODULE 0{index + 1}
                  </span>

                  <h3 className="mt-3 text-xl font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-4 leading-7 text-gray-500">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="bg-black px-6 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            label="System Workflow"
            title="How EasyCount Works"
            description="A simplified view of how everyday business activities connect."
          />

          <div className="grid gap-5 md:grid-cols-4">
            {[
              ["01", "Purchase", "Record incoming products.", Receipt],
              ["02", "Inventory", "Organize available stock.", Package],
              ["03", "Sales", "Record outgoing products.", ShoppingCart],
              ["04", "Overview", "Review business information.", BarChart3],
            ].map(([number, title, description, Icon]) => (
              <div
                key={number}
                className="relative rounded-2xl border border-gray-700 bg-gray-900 p-7"
              >
                <span className="text-sm font-bold text-yellow-400">
                  {number}
                </span>
                <Icon className="my-6 text-yellow-400" size={32} />
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section id="technology" className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionTitle
            label="Technology Stack"
            title="Built With Modern Technologies"
            description="The technologies used in the EasyCount project."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {technologies.map(([name, description]) => (
              <div
                key={name}
                className="flex items-center gap-5 rounded-xl border border-gray-200 p-6"
              >
                <div className="rounded-xl bg-yellow-100 p-3">
                  <CheckCircle2 size={25} />
                </div>
                <div>
                  <h3 className="font-bold">{name}</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section id="contact" className="px-6 pb-24">
        <div className="mx-auto max-w-6xl rounded-3xl bg-yellow-400 px-8 py-16 text-center sm:px-16">
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
            Simpler Management.
            <br />
            Better Organization.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-800">
            EasyCount is our step toward making everyday business
            management more organized through technology.
            Thank you for visiting our project exhibition.
          </p>

          <div className="mt-9 inline-flex items-center gap-2 rounded-xl bg-black px-7 py-4 font-bold text-white">
            Thank You for Your Visit!
            <ArrowRight size={19} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row">
          <p className="text-xl font-black">
            Easy<span className="text-yellow-500">Count</span>
          </p>

          <p className="text-sm text-gray-500">
            University Project Exhibition · Balkh University
          </p>

          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} EasyCount Project
          </p>
        </div>
      </footer>
    </main>
  );
}
