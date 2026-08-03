import { useEffect, useState } from "react";
import axios from "axios";

import UserList from "./components/UserList";
import Loading from "./components/Loading";

const API ="https://jsonplaceholder.typicode.com/users";

function App() {
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [nextStart, setNextStart] = useState(5);


  const fetchUsers = async () => {
    try {
      setLoading(true);

      const response = await fetch(API);

      const data = await response.json();

      setUsers(data.slice(0, 5));

      setLoading(false);
    } 
    catch (err) {
      setLoading(false);
      setError("Failed to fetch users.");
    }
  };
  const loadMoreUsers = async () => {
    try {
      setLoading(true);

      const response = await axios.get(API);

      const nextUsers =response.data.slice(nextStart,nextStart + 5);

      setUsers((prev) => [
        ...prev,
        ...nextUsers,
      ]);
      setNextStart(nextStart + 5);
      setLoading(false);
    }
     catch (err) {
      setLoading(false);
      setError("Axios Request Failed");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div
      style={{width: "800px", margin: "20px auto",
      }}
    >
      <h1>User Directory</h1>

      {loading && <Loading />}
      {error && (
        <h3>{error}</h3>
      )}

      {!loading && !error && (
          <UserList
            users={users}
          />
      )}

      {users.length < 10 && (
        <button
          onClick={ loadMoreUsers}>
          Load More Users
        </button>
      )}
    </div>
  );
}

export default App;