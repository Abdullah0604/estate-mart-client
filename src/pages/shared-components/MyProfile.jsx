import React from "react";

const Profile = () => {
  const {
    displayName,
    email,
    role,
    photoURL,
    totalBought = 0,
    totalPending = 0,
  } = {
    displayName: "Abdullah Rahman",
    email: "abdullah@email.com",
    photoURL: "https://i.ibb.co/ZK5cMzT/user.png",
    role: "user", // or 'admin', 'agent'
    totalBought: 3,
    totalPending: 2,
  };

  return (
    <section className=" pt-36   max-w-3xl mx-auto mt-10">
      <div className="bg-white rounded-lg p-6 shadow-md">
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Profile Picture */}
          <img
            src={photoURL}
            alt={displayName}
            className="w-32 h-32 rounded-full object-cover border-4 border-[#077F46]"
          />

          {/* User Info */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-[#077F46]">{displayName}</h2>
            <p className="text-gray-600">{email}</p>
            {role !== "user" && (
              <span className="inline-block mt-2 px-3 py-1 bg-[#077F46]/10 text-[#077F46] text-sm rounded-full capitalize">
                {role}
              </span>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
          <div className="bg-[#E8F5EC] p-4 rounded-lg text-center">
            <p className="text-3xl font-bold text-[#077F46]">{totalBought}</p>
            <p className="text-[#077F46] font-medium">Properties Bought</p>
          </div>
          <div className="bg-[#E8F5EC] p-4 rounded-lg text-center">
            <p className="text-3xl font-bold text-[#077F46]">{totalPending}</p>
            <p className="text-[#077F46] font-medium">Pending Offers</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
