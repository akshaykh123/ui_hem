import React from "react";

export default function ReferralSuccess({ onClose }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#4B5563] z-50">
      <div className="bg-white rounded-3xl w-11/12 max-w-sm p-6 text-center shadow-lg">
        {/* Illustration */}
        <img
          src="/Letter.png"
          alt="Referral Sent"
          className=" mx-auto mb-4"
        />

        {/* Title */}
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Referral invitation sent!
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4">
          You are about to unsubscribe from the premium plan. Your current plan
          ends in{" "}
          <span className="font-bold text-gray-800">08/08/2026</span>
        </p>

        {/* Button */}
        <button
          onClick={onClose}
          className="w-full bg-blue-600 text-white font-medium rounded-xl py-3 flex items-center justify-center gap-2 active:scale-[0.98] transition"
        >
          Great, thanks! <img src="/Right.png" alt="Close" className="" />
        </button>
      </div>

      {/* Close (X) Button */}
      <button
        onClick={onClose}
        className="absolute bottom-10 bg-white rounded-full p-3 shadow-md active:scale-95 transition"
      >
        <img src="/Close.png" alt="Close" className="" />
      </button>
    </div>
  );
}
