
import './App.css'
import axios from 'axios';
import { useEffect, useState } from 'react';


function App() {

  const [userData, setUserData] = useState([]);
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("");
  const [id, setId] = useState("");
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");

  async function getData(activeToken = token) {
    try {
      if (!activeToken) {
        console.log("token is empty");
        return;
      }
      const res = await axios.get('http://localhost:7070/users', {
        headers: {
          Authorization: `Bearer ${activeToken}`
        }
      });
      setUserData(res.data);
    } catch (err) {
      console.log(err.message);
    }
  }

  useEffect(() => {
    if (token) {
      getData(token);
    }
  }, [token]);

  async function addUser() {

    const user = {
      // id: -1,
      username: username,
      password: password,
      role: role
    }


    try {
      const res = await axios.post('http://localhost:7070/register', user)
      console.log(res.data)
    } catch (err) {
      console.log(err.message)
    }

    await getData(token);

    setUserName('')
    setPassword('')
    setRole('')
  }

  async function deleteUser() {


    try {
      await axios.delete(`http://localhost:7070/users/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
    } catch (err) {
      console.log(err.message)
    }

    await getData(token);

    setId("");
  }


  async function login() {


    const user = {
      username: username,
      password: password
    }

    try {
      localStorage.removeItem("token")
      setToken("")
      const res = await axios.post(`http://localhost:7070/login`, user)
      localStorage.setItem("token", res.data)
      setToken(res.data)
    } catch (err) {
      console.log(err.message)
    }


    getData(token);

    setPassword('')
    setUserName('')

  }

  function getUsernameFromToken(jwt) {
    if (!jwt) return null;
    try {
      const base64Url = jwt.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(atob(base64));

      // Optional: check if expired (exp is in seconds)
      if (payload.exp && payload.exp * 1000 < Date.now()) {
        return null;
      }
      return payload.sub;
    } catch {
      return null;
    }
  }




  const currentUser = getUsernameFromToken(token);

  return (
    <div className="app">
      <h1 className="app-title">User Manager</h1>
      <p className="app-sub">Spring Boot + JWT Authentication</p>

      <div className="grid">
        {/* Register */}
        <section className="card">
          <h2>Register User</h2>
          <input
            className="field"
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUserName(e.target.value)}
          />
          <input
            className="field"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <select
            className="field select-field"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="" disabled>
              Select role
            </option>
            <option value="USER">USER</option>
            <option value="ADMIN">ADMIN</option>
          </select>
          <button className="btn" onClick={addUser}>
            Register
          </button>
        </section>

        {/* Login */}
        <section className="card">
          <h2>Login</h2>
          <input
            className="field"
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUserName(e.target.value)}
          />
          <input
            className="field"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="btn sky" onClick={login}>
            Login
          </button>
        </section>

        {/* Delete */}
        <section className="card">
          <h2>Delete User</h2>
          <input
            className="field"
            type="text"
            placeholder="Enter ID to delete"
            value={id}
            onChange={(e) => setId(e.target.value)}
          />
          <button className="btn rose" onClick={deleteUser}>
            Delete User
          </button>
        </section>

        {/* Session */}
        <section className="card wide session-card">
          <div className="session-top">
            <div className="session-identity">
              <div className={`session-avatar ${currentUser ? "online" : ""}`}>
                {currentUser ? currentUser[0].toUpperCase() : "?"}
              </div>
              <div>
                <p className="session-label">Active Session</p>
                <h2 className="session-user">
                  {currentUser ?? "Not logged in"}
                </h2>
              </div>
            </div>

            <div className="session-actions">
              <span className={`status-pill ${currentUser ? "active" : "idle"}`}>
                <span className="status-dot" />
                {currentUser ? "Authenticated" : "Signed Out"}
              </span>
            </div>
          </div>

          <div className="token-box">
            <div className="token-header">
              <span className="token-title">JWT Bearer Token</span>
              {token && (
                <button
                  type="button"
                  className="mini-btn"
                  onClick={() => navigator.clipboard.writeText(token)}
                >
                  Copy
                </button>
              )}
            </div>
            <p className="token">{token || "No active token — log in above to generate one."}</p>
          </div>
        </section>
        {/* Users List */}
        <section className="card wide">
          <h2>Users ({userData.length})</h2>
          {userData.length === 0 ? (
            <p className="empty">No users loaded. Log in to fetch users.</p>
          ) : (
            <div className="users">
              {userData.map((user) => (
                <div className="user" key={user.id}>
                  <div className="avatar">
                    {user.username ? user.username[0].toUpperCase() : "?"}
                  </div>
                  <div className="user-main">
                    <p className="user-name">{user.username}</p>
                    <p className="user-id">ID #{user.id}</p>
                  </div>
                  <span className="role">{user.role}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App
