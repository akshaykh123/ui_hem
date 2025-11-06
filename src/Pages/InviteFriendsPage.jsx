import React, { useState, useEffect } from "react";

export default function InviteFriendsPage() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock API call
  useEffect(() => {
    setTimeout(() => {
      setContacts([
        {
          id: 1,
          name: "Joshua Smith",
          phone: "(+1) 234 - 567 - 999",
          status: "Invited",
          image: "/images/user1.png",
        },
        {
          id: 2,
          name: "X_AE_b-22",
          phone: "(+1) 234 - 567 - 999",
          status: "Pending",
          image: "/images/user2.png",
        },
        {
          id: 3,
          name: "Shinomiya Kaguya",
          phone: "(+1) 234 - 567 - 999",
          status: "Invite",
          image: "/images/user3.png",
        },
        {
          id: 4,
          name: "Azunyan U. Wu",
          phone: "(+1) 234 - 567 - 999",
          status: "Invite",
          image: "/images/user4.png",
        },
      ]);
      setLoading(false);
    }, 800);
  }, []);

  const handleInvite = (id) => {
    setContacts((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: "Invited" } : c
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col px-4 py-6">
      {/* Back Button */}
      <div className="flex items-start mb-4">
        <button>
          <img
            src="/Back.png"
            alt="Back"
            className=""
          />
        </button>
      </div>

      {/* Heading */}
      <h2 className="text-2xl font-semibold text-gray-800 mb-2">
        Invite your friend
      </h2>
      <p className="text-gray-500 text-sm mb-6">
        Let’s invite your friend to experience the app and get your referral bonus
      </p>

      <h3 className="text-gray-800 font-semibold mb-3">My Contacts</h3>

      {/* Contacts List */}
      <div className="space-y-4 mb-8">
        {loading ? (
          <>
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="w-full h-16 bg-gray-200 rounded-2xl animate-pulse"
              ></div>
            ))}
          </>
        ) : (
          contacts.map((contact) => (
            <div
              key={contact.id}
              className="flex items-center justify-between bg-white shadow-sm rounded-2xl px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <img
                  src={contact.image}
                  alt={contact.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-800 text-sm">
                    {contact.name}
                  </h4>
                  <div className="flex items-center gap-1">
                    <img
                      src="/Call.png"
                      alt="Call"
                      className="w-4 h-4"
                    />
                    <p className="text-gray-500 text-xs">{contact.phone}</p>
                  </div>
                </div>
              </div>

              {/* Invite Button / Status */}
              <div>
                {contact.status === "Invite" ? (
                  <button
                    onClick={() => handleInvite(contact.id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-4 py-1.5 rounded-lg transition"
                  >
                    Invite
                  </button>
                ) : (
                  <button
                    disabled
                    className="bg-gray-100 text-gray-400 text-xs font-medium px-4 py-1.5 rounded-lg opacity-60 cursor-not-allowed blur-[0.2px]"
                  >
                    {contact.status}
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add New Contact Button */}
      <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-base font-medium px-8 py-3 rounded-xl shadow-md transition-all">
        <img
          src="/Add.png"
          alt="Add"
          className=""
        />
        Add New Contact
      </button>
    </div>
  );
}
