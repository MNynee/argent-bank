import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/argentBankLogo.webp";
import "./header.css";
import { useDispatch, useSelector } from "react-redux";
import { logOut } from "../../store/userSlice";
import { getAuthState } from "../../store/selectors";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loggedIn = useSelector(getAuthState)

  const handleLogOut = () => {
    dispatch(logOut())
    localStorage.removeItem('token')
    navigate('/sign-in')
  };

  return (
    <nav className="main-nav">
      <NavLink to="/" end="" className="main-nav-logo main-nav-link">
        <img
          className="main-nav-logo-image"
          src={logo}
          alt="Argent Bank Logo"
        />
        <h1 className="sr-only">Argent Bank</h1>
      </NavLink>
      <div>
        <button className="main-nav-item main-nav-link" onClick={() => {
          if (loggedIn !== null) {
            handleLogOut()
          } else {
            navigate("/sign-in")
          }
        }}>
          <i className="fa fa-user-circle"></i>
          {loggedIn !== null ? "Sign out" : "Sign In"}
        </button>
      </div>
    </nav>
  );
};

export default Header;
