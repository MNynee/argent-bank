import { useDispatch, useSelector } from "react-redux";
import { editUsername, getUserData } from "../../api/api";
import { getAuthState } from "../../store/selectors";
import { updateUserName } from "../../store/userSlice";
import { useEffect, useState } from "react";
import './user.css'

const User = () => {
  const dispatch = useDispatch()
  const loggedIn = useSelector(getAuthState)
  const [isEditing, setIsEditing] = useState(false)
  const [userData, setUserData] = useState({})

  const handleSubmit = async (e) => {
    e.preventDefault()

    const username = e.target.username.value

    try {
      await editUsername(username, loggedIn)
      dispatch(updateUserName(username))
      setUserData((prev) => ({
        ...prev,
        userName: username,
      }))
      setIsEditing(false)
    } catch (error) {
      alert("On n'a pas pu modifier votre username.")
      throw error
    }
  }

  useEffect(() => {
    async function fetchUserData() {
      const data = await getUserData(loggedIn)
      setUserData(data.body)
    }
      
    if(loggedIn) fetchUserData()
  }, [loggedIn])

  return (
    <div className='main bg-dark'>
      {isEditing ? (
        <div className="header">
          <h1>Edit user info</h1>
          <form className="form" onSubmit={handleSubmit}>
            <div className="form-inputs">
              <label htmlFor="username">
                Username:
                <input type="text" name="username" id="username" defaultValue={userData.userName} />
              </label>
              <label htmlFor="firstName">
                Fisrt name:
                <input type="text" name="firstName" id="firstName" value={userData.firstName} readOnly/>
              </label>
              <label htmlFor="lastName">
                Last name:
                <input type="text" name="lastName" id="lastName" value={userData.lastName} readOnly/>
              </label>
            </div>
            <div className="buttons">
              <button className="edit-button" type="submit">Save</button>
              <button className="edit-button" onClick={() => setIsEditing(false)}>Cancel</button>
            </div>
          </form>
        </div>
        ) :
        (<div className="header">
          <h1>Welcome back<br />{userData.firstName} {userData.lastName}</h1>
          <button className="edit-button" onClick={() => setIsEditing(true)}>Edit Name</button>
        </div>)
      }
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