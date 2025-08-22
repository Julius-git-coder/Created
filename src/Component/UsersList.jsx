import React, { useEffect } from "react";
import { useStore } from "../Store/useStore";

const UsersList = () => {
  const {
    show,
    showButton,
    users,
    editUsers,
    deleteUsers,
    fetchUsers,
    name,
    email,
    setName,
    setEmail,
    addUsers,
  } = useStore();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return (
    <div className="mt-5 p-5 relative">
      {users.map((user, index) => (
        <div
          key={user.id}
          className="flex justify-between items-center border rounded-2xl p-2 mb-3"
        >
          {/* Avatar + info */}
          <div className="flex items-center">
            <div className="shadow-lg bg-green-400 h-10 w-10 flex justify-center items-center rounded-full font-bold text-white">
              {user.name[0]?.toUpperCase()}
            </div>
            <div className="ml-3">
              <h1 className="font-semibold">{user.name}</h1>
              <p className="text-gray-500 text-sm">{user.email}</p>
            </div>
          </div>

          {/* Edit / Delete buttons */}
          <div className="space-x-3">
            <button
              onClick={() => editUsers(index)}
              className="text-blue-500 font-semibold hover:underline"
            >
              Edit
            </button>
            <button
              onClick={() => deleteUsers(index)}
              className="text-red-500 font-semibold hover:underline"
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      {/* Edit Modal */}
      {show && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/30 z-10">
          <div className="shadow-lg bg-white rounded-2xl w-[38rem] p-5">
            <h1 className="text-xl font-bold mb-4 text-center text-blue-600">
              Edit User
            </h1>

            <label className="block mt-2 font-medium">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-200 p-2 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <label className="block font-medium">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-200 p-2 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <button
              onClick={addUsers} // save changes
              className="w-full mt-4 bg-blue-500 text-white p-3 rounded-xl hover:bg-blue-600 transition"
            >
              Save Changes
            </button>
            <button
              onClick={showButton} // cancel
              className="w-full mt-2 bg-gray-400 text-white p-3 rounded-xl hover:bg-gray-500 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersList;
