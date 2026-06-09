

import { plans } from "@/helper/utils";
import { CheckCircle, Shield } from "lucide-react";





const Pricing = () => {
  return (
    <section id="pricing" className="py-24 px-6 md:px-12 w-300 mx-auto">
      <div className="text-center mb-16">
        <span className="flex mb-4 items-center justify-center gap-2 border rounded-lg mx-auto w-[15%] text-sm">
          <Shield size={11} className="" /> Simple pricing
        </span>
        <h2
          className="text-3xl md:text-5xl font-extrabold tracking-tight"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Start free. Upgrade <span className="">when ready.</span>
        </h2>
        <p className="mt-4 max-w-md mx-auto">
          Your first 3 requests are completely free - no card needed.
        </p>
        <div className="flex justify-center mt-6">
          {/* <StatusBadge /> */}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 items-center">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`border  rounded-lg p-8 flex flex-col gap-6 relative transition-all duration-300 
                border-indigo-500/20 shadow-2xl shadow-indigo-500/10 scale-[1.02]
                
            }`}
          >
            {plan.badge && (
              <span
                className={`absolute -top-2 left-1/2 -translate-x-1/2 text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                  plan.highlight
                    ? "bg-linear-to-r from-indigo-500 to-emerald-400 text-white"
                    : "bg-white/10 text-white/60"
                }`}
              >
                {plan.badge}
              </span>
            )}

            <div>
              <p className="text-xs  uppercase tracking-widest mb-1">
                {plan.name}
              </p>
              <div className="flex items-end gap-1">
                <span
                  className="text-4xl font-black"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-sm mb-1">
                    {plan.period}
                  </span>
                )}
              </div>
              <p className=" text-sm mt-1">{plan.desc}</p>
            </div>
            <div className="w-full mx-auto h-px bg-red-900/10"></div>

            <ul className="flex flex-col gap-3">
              {plan.features.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm"
                >
                  <CheckCircle
                    size={14}
                    className="text-emerald-400 shrink-0 mt-0.5"
                  />
                  {item}
                </li>
              ))}
            </ul>

            {/* <PlanCTA plan={plan} highlight={plan.highlight} /> */}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
