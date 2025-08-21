import React from "react";

const UserList = ({ users }) => {
  return (
    <ul className="space-y-2">
      {users.map((user,index) => (
        <li key={index} className="p-4 bg-white rounded shadow">
          <h3 className="font-semibold">{user.name}</h3>
          <p className="text-sm text-gray-600">{user.role}</p>
        </li>
      ))}
    </ul>
  );
};

export default UserList;