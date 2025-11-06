import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <h1 className="logo">📚 Course Platform</h1>
        <ul className="nav-menu">
          <li>
            <Link href="/" data-page="courses">
              Courses
            </Link>
          </li>
          <li>
            <Link href="/students" data-page="students">
              Students
            </Link>
          </li>
          <li>
            <Link href="/teachers" data-page="teachers">
              Teachers
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

