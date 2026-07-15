import React from "react";
import {
  Store,
  Building2,
  Package,
  Bell,
  Zap,
  Landmark,
  ArrowRight,
} from "lucide-react";

const businessTypes = [
  {
    icon: <Store size={42} className="text-blue-600" />,
    title: "Single Store",
  },
  {
    icon: <Building2 size={42} className="text-blue-900" />,
    title: "Multi-Location",
  },
  {
    icon: <Package size={42} className="text-indigo-700" />,
    title: "Wholesale",
  },
  {
    icon: <Bell size={42} className="text-slate-700" />,
    title: "Hospitality",
  },
  {
    icon: <Zap size={42} className="text-blue-700" />,
    title: "Energy",
  },
  {
    icon: <Landmark size={42} className="text-slate-700" />,
    title: "Enterprise",
  },
];

const BusinessSection = () => {
  return (
    <section className="bg-white py-20">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-[1fr_2px_2fr] gap-10 items-start">

          {/* LEFT */}

          <div>

            <p className="uppercase tracking-[3px] text-blue-700 text-sm font-semibold mb-5">
              What is Our Platform?
            </p>

            <h2 className="text-5xl font-bold leading-tight text-gray-900">
              Enterprise
              <br />
              Operating
              <br />
              Platform
            </h2>

            <p className="text-gray-600 leading-8 mt-8">
              Our platform connects applications, data, automation, and
              intelligence into one unified ecosystem, helping businesses
              simplify operations and improve productivity.
            </p>

            <p className="text-gray-600 leading-8 mt-6">
              Replace disconnected systems with a single platform built for
              growth, efficiency, collaboration, and smarter decision-making.
            </p>

            <button className="flex items-center gap-2 text-blue-600 font-semibold mt-10 hover:gap-3 duration-300">
              Learn More
              <ArrowRight size={18} />
            </button>

          </div>

          {/* Divider */}

          <div className="hidden lg:block w-px bg-gray-200 h-full"></div>

          {/* RIGHT */}

          <div>

            <p className="uppercase tracking-[3px] text-blue-700 text-sm font-semibold mb-8">
              Built For Every Business
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-5">

              {businessTypes.map((item, index) => (

                <div
                  key={index}
                  className="bg-gray-50 rounded-xl border hover:border-blue-500 hover:shadow-lg transition duration-300 p-6 text-center"
                >

                  <div className="flex justify-center">
                    {item.icon}
                  </div>

                  <h3 className="mt-5 font-semibold text-gray-800">
                    {item.title}
                  </h3>

                </div>

              ))}

            </div>

            <p className="text-gray-600 text-lg mt-10 leading-8">
              One shared platform enables every department and location to work
              together efficiently while providing complete visibility into
              business operations.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
};

export default BusinessSection;