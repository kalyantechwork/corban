import React from "react";
import {
  Briefcase,
  ShoppingCart,
  Brain,
  CheckCircle2,
  Cloud,
  Code2,
  Wifi,
  ShieldCheck,
  Users,
} from "lucide-react";

const serviceCards = [
  {
    title: "Business Suite",
    color: "text-blue-700",
    icon: <Briefcase size={42} className="text-blue-600" />,
    features: [
      "Inventory Control",
      "Procurement",
      "Supplier Management",
      "Customer Management",
      "Finance & Billing",
      "Reports & Analytics",
      "Workflow Automation",
      "Document Storage",
    ],
  },
  {
    title: "Commerce Platform",
    color: "text-purple-700",
    icon: <ShoppingCart size={42} className="text-purple-600" />,
    features: [
      "Point of Sale",
      "Payment Gateway",
      "Order Processing",
      "Multi-Store",
      "Customer Rewards",
      "Online Orders",
      "Inventory Sync",
      "Sales Dashboard",
    ],
  },
  {
    title: "AI & Insights",
    color: "text-teal-700",
    icon: <Brain size={42} className="text-teal-500" />,
    features: [
      "AI Assistant",
      "Predictive Reports",
      "Business Insights",
      "Decision Support",
      "Operational Dashboards",
      "Forecasting",
      "Smart Alerts",
      "Analytics",
    ],
  },
];

const principles = [
  {
    icon: <Cloud size={42} className="text-blue-500" />,
    title: "Cloud Ready",
    desc: "Deploy securely with modern cloud infrastructure.",
  },
  {
    icon: <Code2 size={42} className="text-indigo-600" />,
    title: "API First",
    desc: "Integrate easily using REST APIs and webhooks.",
  },
  {
    icon: <Wifi size={42} className="text-cyan-500" />,
    title: "Offline Support",
    desc: "Continue working without internet connectivity.",
  },
  {
    icon: <ShieldCheck size={42} className="text-green-500" />,
    title: "Enterprise Security",
    desc: "Role-based access, encryption and audit logs.",
  },
  {
    icon: <Users size={42} className="text-sky-500" />,
    title: "Multi Tenant",
    desc: "Support multiple organizations from one platform.",
  },
];

const PlatformServices = () => {
  return (
    <section className="bg-gray-50 py-20">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <h2 className="text-center text-sm uppercase tracking-[4px] text-blue-700 font-semibold">
          Core Platform Services
        </h2>

        {/* Top Cards */}

        <div className="grid lg:grid-cols-3 gap-8 mt-10">

          {serviceCards.map((service, index) => (

            <div
              key={index}
              className="bg-white rounded-2xl border shadow-sm hover:shadow-xl transition duration-300 p-8"
            >

              <div className="flex items-center gap-4">

                {service.icon}

                <h3 className={`text-2xl font-bold ${service.color}`}>
                  {service.title}
                </h3>

              </div>

              <div className="grid grid-cols-2 gap-x-8 gap-y-4 mt-8">

                {service.features.map((item, i) => (

                  <div
                    key={i}
                    className="flex items-center gap-2 text-gray-700"
                  >
                    <CheckCircle2
                      size={18}
                      className="text-green-500"
                    />

                    <span>{item}</span>

                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

        {/* Principles */}

        <h2 className="text-center text-sm uppercase tracking-[4px] text-blue-700 font-semibold mt-20">
          Platform Principles
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-10">

          {principles.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-xl border p-8 text-center hover:shadow-lg transition duration-300"
            >

              <div className="flex justify-center">
                {item.icon}
              </div>

              <h3 className="font-bold text-xl mt-5">
                {item.title}
              </h3>

              <p className="text-gray-500 mt-4 leading-7">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default PlatformServices;