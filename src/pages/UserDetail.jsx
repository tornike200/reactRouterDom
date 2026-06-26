import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../components/Loader";

const URL = "https://jsonplaceholder.typicode.com/users";

export default function UserDetail() {
  const { id: userId } = useParams();
  const [user, setUser] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function getUserById() {
      try {
        const response = await fetch(URL + `/${userId}`);

        if (!response.ok) throw new Error("Can't fetch data !!!");

        const data = await response.json();

        setUser(data);
        setIsLoading(false);
      } catch (error) {
        console.log(error);
      }
    }

    getUserById();
  }, [userId]);

  console.log(user);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div className="p-5 bg-red-200 rounded-xl max-w-80 m-5">
          <h2>
            <span className="font-bold text-green-600 text-xl">name:</span> {user?.name}
          </h2>
          <h2>
            <span className="font-bold text-green-600 text-xl">email:</span> {user?.email}
          </h2>
          <h2>
            <span className="font-bold text-green-600 text-xl">phone:</span> {user?.phone}
          </h2>
          <h2>
            <span className="font-bold text-green-600 text-xl">address:</span>{" "}
            {user?.address?.city}{" "}
          </h2>
          <h2>
            <span className="font-bold text-green-600 text-xl">website:</span> {user?.website}{" "}
          </h2>
        </div>
      )}
    </>
  );
}
