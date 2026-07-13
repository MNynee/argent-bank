import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/argentBankLogo.webp";
import { useDispatch, useSelector } from "react-redux";
import { logOut } from "../../store/userSlice";
import { getAuthState, getUsernameState } from "../../store/selectors";
import { getUserData } from "../../api/api";
import { useEffect, useState } from "react";
import "./header.css";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loggedIn = useSelector(getAuthState)
  const userName = useSelector(getUsernameState)
  const [username, setUsername] = useState('')

  const handleLogOut = () => {
    dispatch(logOut())
    localStorage.removeItem('token')
    navigate('/')
  };

  useEffect(() => {
    async function fetchUsername() {
      const data = await getUserData(loggedIn)
      setUsername(data.body.userName)
    }
    
    if(loggedIn) fetchUsername()
  }, [loggedIn])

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
        {loggedIn !== null ? (
          <NavLink to={'/user'} className="main-nav-item main-nav-link">
            {userName || username}<i className="fa-solid fa-circle-user"></i>
          </NavLink>
        ):(null)}
        <button className="main-nav-item main-nav-link" onClick={() => {
          if (loggedIn !== null) {
            handleLogOut()
          } else {
            navigate("/sign-in")
          }
        }}>
          <i className="fa-solid fa-power-off"></i>
          {loggedIn !== null ? "Sign out" : "Sign In"}
        </button>
      </div>
    </nav>
  );
};

export default Header;
