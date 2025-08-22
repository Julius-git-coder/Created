import React from "react";
import { useStore } from "../Store/useStore";

const Form = () => {
  const { setEmail, setName, name, email, addUsers } = useStore();

  return (
    <div className="min-h-screen bg-gray-200 p-10 flex justify-center items-center">
      <div className="shadow-lg bg-white rounded-2xl w-[38rem] p-5">
        <h1 className="text-xl font-bold mb-4">Add New User</h1>

        <label className="block mt-2">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-gray-200 p-2 rounded mb-3"
        />

        <label className="block">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-gray-200 p-2 rounded mb-3"
        />

        <button
          onClick={addUsers}
          className="w-full mt-4 bg-blue-500 text-white p-3 rounded-xl"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default Form;
