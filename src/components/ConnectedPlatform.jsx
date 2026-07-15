import React from "react";
import {
  AppWindow,
  ShoppingCart,
  CreditCard,
  Monitor,
  Building2,
  Puzzle,
  Store,
  Bell,
  Zap,
  Leaf,
  HeartPulse,
  Landmark,
} from "lucide-react";

const integrations = [
  {
    icon: <AppWindow size={36} className="text-blue-600" />,
    title: "Applications",
  },
  {
    icon: <ShoppingCart size={36} className="text-blue-600" />,
    title: "POS Systems",
  },
  {
    icon: <CreditCard size={36} className="text-blue-600" />,
    title: "Payments",
  },
  {
    icon: <Monitor size={36} className="text-blue-600" />,
    title: "Hardware",
  },
  {
    icon: <Building2 size={36} className="text-blue-600" />,
    title: "ERP Systems",
  },
  {
    icon: <Puzzle size={36} className="text-blue-600" />,
    title: "APIs",
  },
];

const industries = [
  {
    icon: <Store size={42} className="text-blue-600" />,
    title: "Retail",
    status: "Available",
    border: "border-blue-500",
    statusColor: "text-blue-600",
  },
  {
    icon: <Bell size={42} className="text-purple-500" />,
    title: "Hospitality",
    status: "Coming Soon",
    border: "border-gray-200",
    statusColor: "text-gray-500",
  },
  {
    icon: <Zap size={42} className="text-green-500" />,
    title: "Energy",
    status: "Coming Soon",
    border: "border-gray-200",
    statusColor: "text-gray-500",
  },
  {
    icon: <Leaf size={42} className="text-lime-600" />,
    title: "Sustainability",
    status: "Coming Soon",
    border: "border-gray-200",
    statusColor: "text-gray-500",
  },
  {
    icon: <HeartPulse size={42} className="text-cyan-500" />,
    title: "Healthcare",
    status: "Coming Soon",
    border: "border-gray-200",
    statusColor: "text-gray-500",
  },
  {
    icon: <Landmark size={42} className="text-slate-600" />,
    title: "Finance",
    status: "Coming Soon",
    border: "border-gray-200",
    statusColor: "text-gray-500",
  },
];

const ConnectedPlatform = () => {
  return (
    <section className="bg-white py-20">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-[1fr_auto_1.4fr] gap-10">

          {/* LEFT */}

          <div>

            <p className="uppercase tracking-[3px] text-blue-700 text-sm font-semibold">
              Connected Platform
            </p>

            <h2 className="text-5xl font-bold text-gray-900 mt-4 leading-tight">
              Everything
              <br />
              Works Together
            </h2>

            <p className="mt-6 text-gray-600 leading-8">
              Connect your applications, hardware, payment systems,
              cloud services, and enterprise software from one
              intelligent platform.
            </p>

            <div className="grid grid-cols-3 gap-6 mt-10">

              {integrations.map((item, index) => (

                <div
                  key={index}
                  className="flex flex-col items-center text-center group"
                >

                  <div className="w-16 h-16 rounded-xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-600 transition">

                    <div className="group-hover:text-white transition">
                      {item.icon}
                    </div>

                  </div>

                  <p className="mt-3 text-sm font-medium text-gray-700">
                    {item.title}
                  </p>

                </div>

              ))}

            </div>

          </div>

          {/* Divider */}

          <div className="hidden lg:block w-px bg-gray-200"></div>

          {/* RIGHT */}

          <div>

            <p className="uppercase tracking-[3px] text-blue-700 text-sm font-semibold mb-8">
              Industry Solutions
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

              {industries.map((item, index) => (

                <div
                  key={index}
                  className={`border ${item.border} rounded-2xl p-8 text-center hover:shadow-xl hover:-translate-y-2 transition duration-300`}
                >

                  <div className="flex justify-center">
                    {item.icon}
                  </div>

                  <h3 className="mt-5 text-xl font-semibold">
                    {item.title}
                  </h3>

                  <p className={`mt-3 text-sm font-medium ${item.statusColor}`}>
                    {item.status}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ConnectedPlatform;