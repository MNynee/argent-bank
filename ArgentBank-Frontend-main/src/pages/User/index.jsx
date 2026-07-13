import { useSelector } from "react-redux";
import { getUserData } from "../../api/api";
import { getAuthState } from "../../store/selectors";
import { useEffect, useState } from "react";
import './user.css'

const User = () => {

  const loggedIn = useSelector(getAuthState)
  const [userData, setUserData] = useState({})

  useEffect(() => {
      async function fetchUserData() {
        const data = await getUserData(loggedIn)
        setUserData(data.body)
      }
      
      if(loggedIn) fetchUserData()
    }, [loggedIn])

  return (
    <div className='main bg-dark'>
        <div className="header">
        <h1>Welcome back<br />{userData.firstName} {userData.lastName}</h1>
        <button className="edit-button">Edit Name</button>
      </div>
      <h2 className="sr-only">Accounts</h2>
      <section className="account">
        <div className="account-content-wrapper">
          <h3 className="account-title">Argent Bank Checking (x8349)</h3>
          <p className="account-amount">$2,082.79</p>
          <p className="account-amount-description">Available Balance</p>
        </div>
        <div className="account-content-wrapper cta">
          <button className="transaction-button">View transactions</button>
        </div>
      </section>
      <section className="account">
        <div className="account-content-wrapper">
          <h3 className="account-title">Argent Bank Savings (x6712)</h3>
          <p className="account-amount">$10,928.42</p>
          <p className="account-amount-description">Available Balance</p>
        </div>
        <div className="account-content-wrapper cta">
          <button className="transaction-button">View transactions</button>
        </div>
      </section>
      <section className="account">
        <div className="account-content-wrapper">
          <h3 className="account-title">Argent Bank Credit Card (x8349)</h3>
          <p className="account-amount">$184.30</p>
          <p className="account-amount-description">Current Balance</p>
        </div>
        <div className="account-content-wrapper cta">
          <button className="transaction-button">View transactions</button>
        </div>
      </section>
    </div>
  )
}

export default User