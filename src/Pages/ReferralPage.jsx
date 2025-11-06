import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ReferralPage() {
  const [referralCode, setReferralCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  // Mock API for now
  useEffect(() => {
    // axios
    //   .get("http://localhost:5000/api/referral") // replace with your backend API
    //   .then((res) => {
    //     setReferralCode(res.data.code);
    //     // setLoading(false);
    //   })
    //   .catch((err) => {
    //     console.error("Error fetching referral:", err);
    //     // setLoading(false);
    //   });

    setTimeout(() => {
      setReferralCode("BJENF88MX"); // mock code
      setLoading(false);
    }, 1000);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    alert(`Share this code: ${referralCode}`);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4 py-6 sm:px-6">
      {/* Top Section (you’ll place your back button image here) */}
      <div className="w-full flex items-start mb-4">
        <button>
          <img
            src="/Back.png" // your custom back icon
            alt="Back"
            className=""
          />
        </button>
      </div>

      {/* Illustration */}
      <img
        src="/Frame.png" // your main illustration
        alt="Gift"
        className="w-40 sm:w-56 mb-6"
      />

      {/* Heading */}
      <h2 className="text-center text-2xl sm:text-3xl font-semibold text-gray-800 mb-6">
        Here’s your referral code. Let’s share it!
      </h2>

      {/* Referral Code Box */}
      {loading ? (
        <div className="w-72 h-12 bg-gray-200 rounded-xl animate-pulse mb-6"></div>
      ) : (
        <div className="flex items-center bg-white shadow-sm border border-gray-200 rounded-xl px-4 py-3 mb-6 w-72">
          <input
            type="text"
            value={referralCode}
            readOnly
            className="flex-1 text-left text-lg font-semibold text-gray-800 bg-transparent outline-none"
          />
          <button onClick={handleCopy}>
            <img
              src="/Copy.png" // your copy icon
              alt="Copy"
              className="w-5 h-5 background-transparent"
            />
          </button>
        </div>
      )}

      {/* Share Button */}
      <button
        onClick={handleShare}
        disabled={loading}
        className={`flex items-center justify-center gap-2 text-white text-base font-medium px-8 py-3 rounded-xl w-72 shadow-md transition-all ${
          loading
            ? "bg-blue-300 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700 active:scale-[0.98]"
        }`}
      >
        {loading ? "Loading..." : "Share referral"}
        <img
          src="/share-icon.png" // your share icon
          alt="Share"
          className=""
        />
      </button>

      {/* Copy Feedback */}
      {copied && (
        <p className="text-green-600 text-sm mt-3 transition-all">
          Code copied to clipboard!
        </p>
      )}
    </div>
  );
}
