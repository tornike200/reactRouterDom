import { Link } from "react-router-dom";

export default function UserCard({ user }) {
  return (
    <>
      <div className="p-2 bg-red-200 rounded hover:scale-110 transition-all">
        <h2>{user.name}</h2>
        <h2>{user.email}</h2>
        <Link
          to={`/userdetail/${user.id}`}
          className="px-2 rounded mt-2 bg-blue-400 hover:bg-green-400 text-white font-semibold"
        >
          view details
        </Link>
      </div>
    </>
  );
}
