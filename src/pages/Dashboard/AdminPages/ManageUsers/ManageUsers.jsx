import React from "react";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import Loader from "../../../../components/Loader/Loader";
import { confirmAlert, errorAlert, successAlert } from "../../../alerts/alerts";

const ManageUsers = () => {
  const { user: authUser } = useAuth();
  const axiosSecure = useAxiosSecure();
  // const navigate = useNavigate();

  const {
    data: users = [],
    isPending,
    refetch,
  } = useQuery({
    queryKey: ["users", authUser?.email],
    enabled: !!authUser?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/users`);
      return res.data;
    },
  });

  const handleAdmin = async (userId) => {
    const confirm = await confirmAlert(
      "Are you sure you want to assign this user as an Admin?",
      "Yes"
    );

    if (!confirm.isConfirmed) return;

    try {
      const res = await axiosSecure.patch(`/users/${userId}/role`, {
        role: "admin",
      });

      if (res.data.success) {
        successAlert(res.data.message);
        refetch();
      } else {
        errorAlert(res.data.message || "Role update failed");
      }
    } catch (error) {
      errorAlert(error.response?.data?.message || "Something went wrong.");
    }
  };

  const handleAgent = async (userId) => {
    const confirm = await confirmAlert(
      "Are you sure you want to assign this user as an Agent?",
      "Yes"
    );

    if (!confirm.isConfirmed) return;

    try {
      const res = await axiosSecure.patch(`/users/${userId}/role`, {
        role: "agent",
      });

      if (res.data.success) {
        successAlert(res.data.message);
        refetch();
      } else {
        errorAlert(res.data.message || "Role update failed");
      }
    } catch (error) {
      errorAlert(error.response?.data?.message || "Something went wrong.");
    }
  };

  const handleRemoveUser = async (uid) => {
    // Ask for confirmation before deleting
    const confirm = await confirmAlert(
      "This user will be removed from Firebase and your database.",
      "Yes, delete"
    );

    if (!confirm.isConfirmed) return;

    try {
      const res = await axiosSecure.delete(`/users/${uid}`);

      if (res.data.success) {
        successAlert("Deleted!", res.data.message);
        refetch();
      } else {
        errorAlert("Failed!", res.data.message || "Something went wrong.");
      }
    } catch (error) {
      errorAlert(
        "Error!",
        error.response?.data?.message || "Something went wrong."
      );
    }
  };

  const handleFraudAgent = async (agentId) => {
    // Step 1: Confirmation alert
    const result = await confirmAlert(
      "Are you sure you want to mark this user as fraud?",
      "Yes, mark as fraud"
    );

    if (!result.isConfirmed) return;

    try {
      // Step 2: Hit the API to update user and delete properties
      const res = await axiosSecure.patch(`/agent/${agentId}/fraud`);

      if (res.data.success) {
        // Step 3: Show success alert and refetch data
        successAlert("Marked as Fraud", res.data.message);
        refetch(); // refetch user list or property list as needed
      } else {
        // Step 4: Show failure alert
        errorAlert("Failed", res.data.message || "Could not mark as fraud");
      }
    } catch (err) {
      // Step 5: Handle any errors
      console.error(err);
      errorAlert(
        "Error",
        err.response?.data?.message || "Something went wrong"
      );
    }
  };

  if (isPending) return <Loader />;

  return (
    <section className="  py-10">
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
            {users.length
              ? users.map((user) => (
                  <tr
                    key={user._id}
                    className="border-b border-gray-200 hover:bg-gray-50"
                  >
                    <td className="px-4 py-3">{user.name}</td>
                    <td className="px-4 py-3">{user.email}</td>

                    {/* Role/Fraud display */}
                    <td className="px-4 py-3 text-center capitalize">
                      {user.isFraud ? "Fraud" : user.role}
                    </td>

                    {/* Make Admin */}
                    <td className="px-4 py-3 text-center">
                      {user.isFraud ? (
                        <span className="text-gray-400 text-sm">-</span>
                      ) : user.role === "admin" ? (
                        <span className="text-green-600 font-medium text-sm">
                          Already Admin
                        </span>
                      ) : (
                        <button
                          onClick={() => handleAdmin(user._id)}
                          className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm"
                        >
                          Make Admin
                        </button>
                      )}
                    </td>

                    {/* Make Agent */}
                    <td className="px-4 py-3 text-center">
                      {user.isFraud ? (
                        <span className="text-gray-400 text-sm">-</span>
                      ) : user.role === "agent" ? (
                        <span className="text-blue-600 font-medium text-sm">
                          Already Agent
                        </span>
                      ) : (
                        <button
                          onClick={() => handleAgent(user._id)}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                        >
                          Make Agent
                        </button>
                      )}
                    </td>

                    {/* Mark Fraud */}
                    <td className="px-4 py-3 text-center">
                      {user.role === "agent" && !user.isFraud ? (
                        <button
                          onClick={() => handleFraudAgent(user._id)}
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm"
                        >
                          Mark Fraud
                        </button>
                      ) : user.isFraud ? (
                        <span className="text-red-500 font-semibold">
                          Fraud
                        </span>
                      ) : (
                        <span className="text-gray-400 text-sm">-</span>
                      )}
                    </td>

                    {/* Delete */}
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => handleRemoveUser(user.uid)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              : ""}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ManageUsers;
