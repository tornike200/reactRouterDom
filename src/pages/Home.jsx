import { useEffect, useState } from "react";
import UserCard from "../components/UserCard";
import Loader from "../components/Loader";

const URL = "https://jsonplaceholder.typicode.com/users";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function getUsers() {
      try {
        const response = await fetch(URL);

        if (!response.ok) throw new Error("Can't fetch data !!!");

        const data = await response.json();

        setUsers(data);
        setIsLoading(false);
      } catch (error) {
        console.log(error);
      }
    }

    getUsers();
  }, []);

  console.log(users);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 p-10">
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </section>
      )}
    </>
  );
}
