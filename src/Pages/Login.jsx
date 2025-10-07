import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginAdmin } from "../utils/api";

const Login = () => {
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const [logginIn, setLoggingIn] = useState(false);

    const handleSubmit = async () => {
        setLoggingIn(true)
        setError(null);
        const username = document.getElementById("usrname")?.value || "";
        const password = document.getElementById("password")?.value || "";

        if (!username || !password) {
            setError("Invalid Credentials");
            return;
        }

        try {
            const data = await loginAdmin(username, password);
            console.log(data);

            if (data.message === "Login successful") {
                setLoggingIn(false)
                navigate("/admin/offers");
            } else {
                setLoggingIn(false)
                setError(data.message || "Login failed");
            }
        } catch (err) {
            setLoggingIn(false);
            setError("Server error. Please try again.");
            console.error("Login error:", err);
        }
    };

    return (
        <section className="min-w-[320px] w-screen h-screen font-capriola bg-[#F2C744] flex justify-center items-center">
            <div className="w-full lg:w-4/5 h-full grid sm:grid-cols-2 divide-black divide-x-2 items-center">
                <div className="w-full h-1/2 hidden sm:flex items-center justify-center">
                    <img className="w-[100px] sm:w-[220px] lg:w-[320px]" src="/logo.png" alt="logo" />
                </div>

                <div className="w-full h-full flex flex-col items-center py-8 px-3 sm:p-0 sm:items-center sm:justify-center">
                    <div className="flex items-center justify-between sm:justify-center w-full">
                        <h3 className="text-3xl sm:text-3xl lg:text-5xl">Welcome</h3>
                        <img className="w-[100px] sm:w-0 sm:hidden" src="/logo.png" alt="logo" />
                    </div>

                    <label className="mt-5 sm:mt-0 max-w-3/5 sm:max-w-full flex items-center w-full text-center justify-center">
                        Please login to the Admin Dashboard
                    </label>

                    <span className="border-2 sm:border-0 border-black rounded-tr-3xl rounded-bl-3xl sm:py-0 py-16 flex w-full flex-col items-center px-8 mt-14">
                        <label className="font-medium text-xl w-full sm:w-4/5 text-left">Username</label>
                        <input id="usrname" type="text" className="loginInput sm:w-[80%] w-full" />

                        <label className="mt-3 font-medium text-xl w-full sm:w-4/5 text-left">Password</label>
                        <input id="password" type="password" className="loginInput sm:w-[80%] w-full" />

                        <div className="w-full flex justify-center items-center">
                            <button
                                onClick={handleSubmit}
                                className="mt-8 w-fit h-fit font-medium text-xl px-14 py-1 bg-black text-[#F2C744] rounded-lg"
                            >
                                {logginIn ? "Loggin IN.." : "Login"}

                            </button>
                        </div>
                        {error && <small className="mt-5 font-medium text-red-900 underline">{error}</small>}
                    </span>
                </div>
            </div>
        </section>
    );
};

export default Login;
