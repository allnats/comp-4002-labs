import { NavLink } from "react-router";
import "./Navbar.css";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/react";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/organization" end>
        Organization
      </NavLink>
      <NavLink to="/employees">Employees</NavLink>
      <Show when="signed-out">
        <div className="login-buttons">
          {/* Login button */}
          <SignInButton mode="modal">
            <button>Login</button>
          </SignInButton>
          {/* Sign-up button */}
          <SignUpButton mode="modal">
            <button>Sign-up</button>
          </SignUpButton>
        </div>
      </Show>
      <Show when="signed-in">
        <UserButton />
      </Show>
    </nav>
  );
}

export default Navbar;
