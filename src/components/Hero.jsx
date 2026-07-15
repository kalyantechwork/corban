import React from "react";
import {
  Boxes,
  Brain,
  Link2,
  ShieldCheck,
  Users,
  ShoppingCart,
  Hotel,
  Zap,
  Leaf,
  HeartPulse,
  Landmark,
} from "lucide-react";

const features = [
  {
    icon: <Boxes size={34} className="text-blue-600" />,
    title: "All-in-One Platform",
    desc: "Connect every part of your business into a single intelligent platform.",
  },
  {
    icon: <Brain size={34} className="text-green-500" />,
    title: "AI-Powered Operations",
    desc: "Use AI and automation to make smarter business decisions.",
  },
  {
    icon: <Link2 size={34} className="text-purple-500" />,
    title: "Seamless Integrations",
    desc: "Connect with existing systems and third-party services.",
  },
  {
    icon: <ShieldCheck size={34} className="text-orange-500" />,
    title: "Secure & Reliable",
    desc: "Enterprise-grade security with cloud reliability.",
  },
  {
    icon: <Users size={34} className="text-cyan-500" />,
    title: "Scalable for Growth",
    desc: "Grow from startup to enterprise without limitations.",
  },
];

const industries = [
  {
    badge: "NEW",
    title: "Retail",
    desc: "Complete retail management platform.",
    icon: <ShoppingCart size={40} />,
    bg: "from-blue-900 to-slate-900",
    badgeColor: "bg-emerald-500",
  },
  {
    badge: "COMING SOON",
    title: "Hospitality",
    desc: "Hotel and guest experience platform.",
    icon: <Hotel size={40} />,
    bg: "from-purple-900 to-slate-900",
    badgeColor: "bg-purple-600",
  },
  {
    badge: "COMING SOON",
    title: "Energy",
    desc: "Smart operations for energy companies.",
    icon: <Zap size={40} />,
    bg: "from-green-900 to-slate-900",
    badgeColor: "bg-emerald-600",
  },
  {
    badge: "COMING SOON",
    title: "Carbon",
    desc: "Sustainability and carbon intelligence.",
    icon: <Leaf size={40} />,
    bg: "from-orange-900 to-slate-900",
    badgeColor: "bg-orange-500",
  },
  {
    badge: "COMING SOON",
    title: "Health",
    desc: "Healthcare operations platform.",
    icon: <HeartPulse size={40} />,
    bg: "from-blue-800 to-slate-900",
    badgeColor: "bg-blue-600",
  },
  {
    badge: "COMING SOON",
    title: "Finance",
    desc: "Financial operations platform.",
    icon: <Landmark size={40} />,
    bg: "from-cyan-900 to-slate-900",
    badgeColor: "bg-teal-600",
  },
];

const Hero = () => {
  return (
    <section className="bg-gray-50 py-16">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <p className="text-center text-xs tracking-[3px] text-blue-600 font-semibold uppercase">
          Built For Modern Business
        </p>

        <h2 className="text-center text-5xl font-bold mt-3">
          One Platform. Endless Possibilities.
        </h2>

        {/* Features */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mt-14">

          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition duration-300 p-6 border"
            >
              <div>{item.icon}</div>

              <h3 className="font-semibold text-lg mt-5">
                {item.title}
              </h3>

              <p className="text-gray-500 mt-3 text-sm leading-6">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

        {/* Divider */}

        <div className="border-t mt-16"></div>

        {/* Subtitle */}

        <p className="text-center uppercase tracking-[3px] text-blue-700 text-xs font-semibold mt-10">
          Powering Industries. Transforming Businesses.
        </p>

        {/* Industry Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5 mt-10">

          {industries.map((item, index) => (

            <div
              key={index}
              className={`bg-gradient-to-br ${item.bg} rounded-xl h-64 text-white relative overflow-hidden p-5 flex flex-col justify-between hover:-translate-y-2 transition duration-300`}
            >

              <span
                className={`absolute top-4 left-4 ${item.badgeColor} text-xs px-3 py-1 rounded-full`}
              >
                {item.badge}
              </span>

              <div className="flex justify-center mt-8 opacity-90">
                {item.icon}
              </div>

              <div>

                <h3 className="text-xl font-semibold text-center">
                  {item.title}
                </h3>

                <p className="text-center text-sm text-gray-300 mt-3">
                  {item.desc}
                </p>

                <button className="block mx-auto mt-6 text-blue-300 hover:text-white">
                  Learn More →
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Hero;