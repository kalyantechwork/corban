import React from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";

const benefits = [
  "Unified business platform",
  "Cloud-native architecture",
  "Open API integrations",
  "AI-ready foundation",
  "Offline-first operations",
  "Enterprise security",
  "Flexible deployment",
  "Built for long-term growth",
];

const CTASection = () => {
  return (
    <section className="bg-white py-20">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-10 items-center">

          {/* LEFT */}

          <div>

            <p className="text-blue-700 uppercase tracking-[4px] text-sm font-semibold">
              Why Choose Our Platform
            </p>

            <h2 className="text-4xl font-bold mt-4 text-gray-900">
              Everything You Need
              <br />
              To Run Your Business
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5 mt-10">

              {benefits.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2
                    size={20}
                    className="text-blue-600"
                  />

                  <span className="text-gray-700">
                    {item}
                  </span>
                </div>
              ))}

            </div>

          </div>

          {/* RIGHT */}

          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#061B3A] via-[#0B2E66] to-[#143E87] p-10 text-white shadow-2xl">

            {/* Glow Effects */}

            <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>

            <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl"></div>

            <div className="relative z-10">

              <h2 className="text-4xl font-bold leading-tight">
                Ready To Modernize
                <br />
                Your Business?
              </h2>

              <p className="mt-6 text-blue-100 text-lg leading-8 max-w-2xl">
                Streamline operations, connect your business systems,
                improve collaboration, and scale confidently with a
                modern enterprise platform built for growth.
              </p>

              <div className="flex flex-wrap gap-5 mt-10">

                <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-lg font-semibold flex items-center gap-2 transition">

                  Request Demo

                  <ArrowRight size={18} />

                </button>

                <button className="border border-blue-300 hover:bg-white hover:text-blue-700 px-8 py-4 rounded-lg font-semibold transition">

                  Explore Solutions

                </button>

              </div>

            </div>

            {/* Decorative Graphic */}

            <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 items-center justify-center">

              <div className="relative">

                <div className="w-56 h-56 rounded-full border-4 border-blue-400/30"></div>

                <div className="absolute inset-6 rounded-full border border-blue-300/40"></div>

                <div className="absolute inset-12 rounded-full border border-cyan-300/50"></div>

                <div className="absolute inset-20 rounded-full bg-blue-500 shadow-[0_0_80px_rgba(59,130,246,0.8)] flex items-center justify-center">

                  <span className="text-5xl font-bold">
                    ✦
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default CTASection;