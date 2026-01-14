import {useState} from "react";
import { Link } from "react-router-dom";

function LoginForm(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();

        if(!email || !password){
            alert("Please fill all Fields");
            return;
        }

        if(!email.includes("@")){
            setError("Please Enter a valid Email");
            return;
        }

        if(password.length < 8){
            setError("Password must be at least 8 characters");
            return;
        }
        
        setError("");
        console.log("Email:", email);
        console.log("password:", password);
    };
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-200">
            <div className="bg-white p-6 rounded shadow w-80">
                <h2 className="text-lg font-semibold mb-4 text-center">
                Login Form
                </h2>

                {error && (
                    <p className="text-red-500 text-sm mb-3 text-center">
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit} noValidate> 
                    <div className="mb-3">
                        <label className="block text-sm mb-1">
                            Email
                        </label> 
                        <input 
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-3 py-2 border rounded"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm mb-1">
                            Password
                        </label> 
                        <input 
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full px-3 py-2 border rounded"
                        />
                    </div>

                   <button 
                    type="submit"
                    className="w-full bg-blue-700 text-white py-2 rounded"
                   >
                     Submit
                   </button>
                </form>
            </div>
        </div>
    )
}

export default LoginForm;