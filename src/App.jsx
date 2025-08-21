import React, { useState } from "react";
import UserList from "./Components/UserList";
import { users } from "./Data/users";

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredUsers =users.filter(user=>user.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-md mx-auto">
        <input
          type="text"
          placeholder="Search users..."
          className="w-full p-2 mb-4 border rounded"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
        <UserList users={filteredUsers} />
      </div>
    </div>
  );
};

export default App;