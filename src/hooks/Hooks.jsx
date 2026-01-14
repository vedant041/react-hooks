import React, {
  useState,
  useEffect,
  useRef,
  useContext,
  useMemo,
  useCallback,
  useReducer,
  useLayoutEffect
} from "react";

const AppContext = React.createContext("Login");

const Status = React.memo(({ text }) => {
  console.log("Status rendered");
  return (
    <p className="text-center text-sm mt-3 text-gray-600">
      Status: {text}
    </p>
  );
});

function reducer(state, action) {
  if (action === "LOGIN") return "Logged In";
  if (action === "LOGOUT") return "Logged Out";
  return state;
}

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [status, dispatch] = useReducer(reducer, "Logged Out");

  const emailRef = useRef(null);

  const appName = useContext(AppContext);

  useEffect(() => {
    if (email !== "") {
      console.log("Email changed:", email);
    }
  }, [email]);

  useLayoutEffect(() => {
    console.log("useLayoutEffect ran");
    emailRef.current.focus();
  }, []);

  const emailStatus = useMemo(() => {
    if (email === "") return "";
    return email.includes("@") ? "Valid Email" : "Invalid Email";
  }, [email]);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();

      if (!email || !password) {
        setError("All fields are required");
        emailRef.current.focus();
        return;
      }

      if (!email.includes("@")) {
        setError("Enter a valid email");
        return;
      }

      if (password.length < 8) {
        setError("Password must be at least 8 characters");
        return;
      }

      setError("");
      dispatch("LOGIN");
    },
    [email, password]
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white w-96 p-6 rounded-xl shadow-lg">

        <h2 className="text-xl font-semibold text-center mb-1">
          {appName}
        </h2>
        <p className="text-center text-sm text-gray-500 mb-4">
          Login
        </p>

        {error && (
          <p className="text-red-500 text-sm text-center mb-3">
            {error}
          </p>
        )}

        {emailStatus && (
          <p className="text-center text-sm mb-2 text-blue-600">
            {emailStatus}
          </p>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label className="block text-sm mb-1">Email</label>
            <input
              ref={emailRef}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </form>

        <div className="flex justify-between mt-4 text-sm">
          <button
            onClick={() => dispatch("LOGIN")}
            className="text-green-600"
          >
            Login
          </button>

          <button
            onClick={() => dispatch("LOGOUT")}
            className="text-red-600"
          >
            Logout
          </button>
        </div>

        <Status text={status} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppContext.Provider value="Login">
      <LoginForm />
    </AppContext.Provider>
  );
}
