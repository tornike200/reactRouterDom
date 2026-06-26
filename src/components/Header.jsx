import { Link } from "react-router-dom";

export default function Header() {
  return (
    <>
      <header className="py-10 px-30 bg-gray-200">
        <nav>
          <ul className="flex gap-5 justify-end">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
