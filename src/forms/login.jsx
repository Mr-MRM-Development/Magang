import { backendpath } from "../App.jsx"
import "./login.css"
import { useState, useEffect } from "react"

// Fungsi logout yang bisa diekspor
function logout() {
    localStorage.setItem("username", null);
    
    // Dispatch custom event untuk memberi tahu komponen LoginForm
    window.dispatchEvent(new Event('userLoggedOut'));
    
    // Optional: reload halaman
    // window.location.reload();

    document.getElementById("usernameLoginInput").value = "";
    document.getElementById("passwordLoginInput").value = "";
}

// Fungsi checkLogin yang bisa diekspor
function checkLogin() {
    const username = localStorage.getItem("username");
    return !!(username && username !== "null");
}

// Komponen LoginForm
function LoginForm({ onLoginChange }) {
    const [isFormHidden, setIsFormHidden] = useState(true); // Default hidden
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    // Cek login status saat komponen dimuat dan ketika ada event logout
    useEffect(() => {
        updateLoginStatus();
        
        window.addEventListener('userLoggedOut', updateLoginStatus);
        window.addEventListener('userLoggedIn', updateLoginStatus);
        
        return () => {
            window.removeEventListener('userLoggedOut', updateLoginStatus);
            window.removeEventListener('userLoggedIn', updateLoginStatus);
        };
    }, []);

    function updateLoginStatus() {
        const storedUsername = localStorage.getItem("username");
        const isLoggedIn = !!(storedUsername && storedUsername !== "null");
        
        if (isLoggedIn) {
            setIsFormHidden(true);
        } else {
            setIsFormHidden(false);
        }
        
        // Panggil callback jika ada
        if (onLoginChange) {
            onLoginChange(isLoggedIn);
        }
    }

    function handleLogin() {
        if (
            document.getElementById("usernameLoginInput").value === "" ||
            document.getElementById("passwordLoginInput").value === ""
        ) {
            alert("Your Must Fill This!")
        } else {
            fetch(backendpath + `/api/login.php?username=${username}&password=${password}`)
                .then(res => res.json())
                .then(result => {
                    if (result.status === "success") {
                        localStorage.setItem("username", username);
                        
                        // Dispatch event untuk memberi tahu komponen lain
                        window.dispatchEvent(new Event('userLoggedIn'));
                    } else {
                        alert("Username Or Password Hasbened!");
                    }
                })
                .catch(error => {
                    alert(error);
                })
        }
    }

    // Tentukan class berdasarkan isFormHidden
    const formClasses = `login-form card ${isFormHidden ? 'hide' : ''}`;

    return (
        <div className={formClasses}>
            <h1 className="card-heading">Login</h1>
            <input 
                type="text" 
                id="usernameLoginInput" 
                placeholder="Username" 
                
                onChange={(e) => setUsername(e.target.value)}
            />
            <input 
                type="password" 
                id="passwordLoginInput" 
                placeholder="Password" 
                
                onChange={(e) => setPassword(e.target.value)}
            />
            <button onClick={handleLogin}>Login</button>
            <h4 className="card-heading">You Must Login To Continue!</h4>
        </div>
    )
}

export { LoginForm, logout, checkLogin }