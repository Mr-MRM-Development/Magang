import React, { useEffect, useState } from 'react';
import './App.css';
import './assets/css/color-pallete.css';

import { Content } from "./layouts/content.jsx";
import { Sidebar } from "./layouts/sidebar.jsx";
import { Layouts } from "./layouts/main.min.jsx";

import { LoginForm, checkLogin, logout } from "./forms/login.jsx";
import { LoadExportForm, showExportForm } from "./forms/export.jsx"

const layouts = new Layouts();
const backendpath = "http://localhost/MAGANG/react/project_magang/backend";

let mainActivityData = [];

function App() {
  const [activityData, setActivityData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bussyRotate, setBussyRotate] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(checkLogin());

  useEffect(() => {
    // Cek login saat komponen dimuat
    setIsLoggedIn(checkLogin());
    
    // Listen untuk event login/logout
    const handleAuthChange = () => {
      setIsLoggedIn(checkLogin());
    };
    
    window.addEventListener('userLoggedIn', handleAuthChange);
    window.addEventListener('userLoggedOut', handleAuthChange);
    
    // Load data
    getActifityData().then(data => {
      if (data) {
        setActivityData(data);
      }
      setLoading(false);
    }).catch(error => {
      console.error("Error loading data:", error);
      setLoading(false);
    });
    
    return () => {
      window.removeEventListener('userLoggedIn', handleAuthChange);
      window.removeEventListener('userLoggedOut', handleAuthChange);
    };
  }, []);

  // Jika sudah login, tampilkan aplikasi utama
  return (
    <>
      {Header("Dashboard")}
      <Center activityData={activityData} loading={loading} />
      {Footer(<h3>&copy; 2025 | M. Rizqy Mubarok</h3>)}
    </>
  )
}

function Header(headerTitle) {
  return (
    <header>
      <h1>{headerTitle}</h1>
    </header>
  )
}

function Center({ activityData, loading }) {
  if (loading) {
    return (
      <div className="center">
        <div className="loading-box">
          <div className="loading-bussy"></div>
          <h1 className="loading-text">Loading data...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="center">
      {Sidebar(
        Profile({
          photo: "src/assets/img/bocchi.png",
          name: "Rizqy Mubarok",
          username: "Mr MRM Development",
          email: "mubarokrizqy101@gmail.com",
          other: (
            <>
              <a href="#" onClick={(e) => {
                e.preventDefault();
                logout();
              }}>Logout</a>
            </>
          )
        })
      )}
      {Content(
        <>
          {/* LoginForm di sini untuk jika perlu refresh tanpa reload page */}
          <LoginForm />
          <LoadExportForm />
          {layouts.Card(
            <>
              <h1 className="card-heading">Data Operator</h1>
              {
                layouts.Table(
                  (<>
                    <tr>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Notes</th>
                      <th>Action</th>
                    </tr>
                    <tr>
                      <td>
                        <input type="text" id="usernameInput" placeholder="Username" />
                      </td>
                      <td>
                        <select id="categoryInput">
                          <option value="PWPB">PWPB</option>
                          <option value="DB">DB</option>
                          <option value="PPLG">PPLG</option>
                        </select>
                      </td>
                      <td>
                        <input type="text" id="noteInput" placeholder="Notes" />
                      </td>
                      <td>
                        <button onClick={() => {insertData()}}>Insert Data</button>
                      </td>
                    </tr>
                  </>), []
                )
              }
            </>
          )}
          {layouts.Card(
            <>
              <h1 className="card-heading">More Operating</h1>
              <table>
                <tr>
                  <td>
                    <button onClick={() => {showExportForm()}}>Export Data</button>
                  </td>
                </tr>
              </table>
            </>
          )}
          {layouts.Card(
            <>
              <h1 className="card-heading">Activity Jurnal</h1>
              {
                layouts.Table(
                  (<tr>
                    <th>No</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Notes</th>
                    <th>Created At</th>
                    <th>Action</th>
                  </tr>),
                  activityData
                )
              }
            </>
          )}
        </>
      )}
    </div>
  )
}

function Profile(data) {
  const { photo, name, username, email, link, other } = data;
  return (
    <div className="profile">
      <img src={photo} alt="Profile" />
      <h3>{name}</h3>
      <span>{email}</span>
      <span>{username}</span>
      <a href={link ?? "#"}>Check Profile</a>
      {other ?? ""}
    </div>
  )
}

function Footer(content) {
  return <footer>{content}</footer>
}

async function getActifityData() {
  try {
    const mainlocdata = [];
    mainActivityData = []
    const response = await fetch(backendpath + "/out/notes.php");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();

    const maindata = [];
    data.forEach((item, index) => {
      const locarray = [
        index + 1, 
        item.username, 
        item.category, 
        item.note, 
        item.created_at,
        (<button onClick={()=>{dropData(item.id)}}>Drop</button>)
      ];
      const locmaindata = [
        index + 1, 
        item.username, 
        item.category, 
        item.note, 
        item.created_at
      ];
      maindata.push(locarray);
      mainlocdata.push(locmaindata);

    });
    mainActivityData = mainlocdata;
    return maindata;
  } catch (error) {
    console.error("Error fetching data:", error);
    return [];
  }
}

function insertData() {
  const username = document.getElementById("usernameInput");
  const category = document.getElementById("categoryInput");
  const note     = document.getElementById("noteInput");
  fetch(backendpath + `/api/create.php?username=${username.value}&category=${category.value}&note=${note.value}`)
    .then(res => res.text())
    .then(feedback => {
      alert(feedback);
      location.reload();
    })
    .catch(error => {
      alert(error);
    })
}

function dropData(id) {
  if (
    confirm("Are you sure to drop this?")
  ) {
    fetch(backendpath + `/api/delete.php?id=${id}`)
      .then(res => res.text())
      .then(feedback => {
        alert(feedback);
        location.reload();
      })
      .catch(error => {
        alert(error);
      })
  }
}

export { App, backendpath, mainActivityData };