import React from "react";
import { ArrowRight } from "lucide-react";

const Banner = () => {
  return (
    <section className="bg-[#051126] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 py-16">

        <div className="grid lg:grid-cols-2 items-center gap-10">

          {/* LEFT */}

          <div>

            <p className="uppercase tracking-[4px] text-blue-400 text-sm font-semibold mb-6">
              THE INTELLIGENT ENTERPRISE PLATFORM
            </p>

            <h1 className="text-6xl font-bold leading-tight">

              Connect.
              <br />

              Operate.
              <br />

              Intelligence.
              <span className="text-blue-500"> Transform.</span>

            </h1>

            <p className="mt-8 text-gray-300 text-lg leading-8 max-w-xl">

              Corban Enterprise is the intelligent operating platform that
              connects applications, data, payments, hardware and AI helping
              businesses run smarter today while preparing for tomorrow.

            </p>

            <div className="flex gap-5 mt-10">

              <button className="bg-blue-600 hover:bg-blue-700 px-7 py-4 rounded-md font-semibold flex items-center gap-2">

                Request a Demo

                <ArrowRight size={18} />

              </button>

              <button className="border border-gray-500 hover:border-white px-7 py-4 rounded-md font-semibold flex items-center gap-2">

                Explore the Platform

                <ArrowRight size={18} />

              </button>

            </div>

          </div>

          {/* RIGHT */}

          <div className="flex justify-center">

            <img
              src="/platform.png"
              alt="Platform"
              className="w-full max-w-xl"
            />

          </div>

        </div>

      </div>
    </section>
  );
};

export default Banner;