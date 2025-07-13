import React from "react";

const users = [
  {
    id: "1",
    name: "Anika Rahman",
    email: "anika@example.com",
    role: "user",
    fraud: false,
  },
  {
    id: "2",
    name: "Fahim Karim",
    email: "fahim@example.com",
    role: "agent",
    fraud: false,
  },
  {
    id: "3",
    name: "Shuvo Islam",
    email: "shuvo@example.com",
    role: "agent",
    fraud: true,
  },
];

const ManageUsers = () => {
  return (
    <section className="px-4 md:px-8 lg:px-12 py-10">
      <h2 className="text-3xl font-bold text-[#077F46] mb-6 text-center">
        Manage Users
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full table-auto bg-white rounded-lg overflow-hidden shadow">
          <thead className="bg-[#077F46] text-white">
            <tr>
              <th className="px-4 py-3 text-left">User Name</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-center">Role</th>
              <th className="px-4 py-3 text-center">Make Admin</th>
              <th className="px-4 py-3 text-center">Make Agent</th>
              <th className="px-4 py-3 text-center">Mark Fraud</th>
              <th className="px-4 py-3 text-center">Delete</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b border-gray-200 hover:bg-gray-50"
              >
                <td className="px-4 py-3">{user.name}</td>
                <td className="px-4 py-3">{user.email}</td>
                <td className="px-4 py-3 text-center capitalize">
                  {user.fraud ? "Fraud" : user.role}
                </td>
                <td className="px-4 py-3 text-center">
                  {user.fraud ? (
                    <span className="text-gray-400 text-sm">-</span>
                  ) : (
                    <button className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm">
                      Make Admin
                    </button>
                  )}
                </td>
                <td className="px-4 py-3 text-center">
                  {user.fraud ? (
                    <span className="text-gray-400 text-sm">-</span>
                  ) : (
                    <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm">
                      Make Agent
                    </button>
                  )}
                </td>
                <td className="px-4 py-3 text-center">
                  {user.role === "agent" && !user.fraud ? (
                    <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm">
                      Mark Fraud
                    </button>
                  ) : user.fraud ? (
                    <span className="text-red-500 font-semibold">Fraud</span>
                  ) : (
                    <span className="text-gray-400 text-sm">-</span>
                  )}
                </td>
                <td className="px-4 py-3 text-center">
                  <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ManageUsers;
