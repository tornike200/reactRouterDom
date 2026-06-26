import { useEffect, useState } from "react";
import UserCard from "../components/UserCard";

const URL = "https://jsonplaceholder.typicode.com/users";

export default function Home() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function getUsers() {
      const response = await fetch(URL);

      const data = await response.json();

      setUsers(data);
    }

    getUsers();
  }, []);

  console.log(users);

  return (
    <>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 p-10">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </section>
    </>
  );
}
