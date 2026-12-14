import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import style from "./RegisterLogin.module.css";
import resetTimer from "../../utils/resetTimer";
import axios from "../../api/axios";
import useAuth from "../../hooks/useAuth";

function Login() {
    const { setAuth, persist, setPersist } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from?.pathname || "/";
    const [data, setData] = useState({ username: "", password: "" });
    const [dataError, setDataError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => { document.title = "Sign-In" }, []);

    useEffect(() => { resetTimer(dataError, setDataError) }, [dataError]);

    useEffect(() => { localStorage.setItem("persist", persist); }, [persist]);

    function setTheData(e) {
        const { name, value } = e.target;
        setData(p => ({ ...p, [name]: value }));
    }

    async function login(e) {
        e.preventDefault();
        try {
            const res = await axios.post("/public/login", data);
            if (res.status === 201) {
                const accessToken = res?.data?.accessToken;
                setAuth({ usr: data.username, accessToken });
                navigate(from, { replace: true });
            }
        } catch (error) {
            if (error.response) setDataError(error.response?.data?.message);
            else setDataError("No Server Response");
        }
    }

    return (
        <div className={style.container}>
            <div className={style.title}>
                <h1>Sign-In</h1>
            </div>

            <div className={style.all}>
                <div className={style.register}>
                    <form className={style.formContainer} onSubmit={login}>
                        <div className={style.inputs}>
                            <label htmlFor="username">Username</label>
                            <input id="username" type="text" name="username" value={data.username} onChange={setTheData} required autoComplete="off" autoFocus />
                        </div>
                        <div className={style.inputs}>
                            <label htmlFor="password">Password</label>
                            <input id="password" type={showPassword ? "text" : "password"} name="password" value={data.password} onChange={setTheData} required autoComplete="off" />
                            <div>
                                <input id="showPassword" type="checkbox" value={showPassword} checked={showPassword} onChange={() => setShowPassword(p => !p)} />
                                <label htmlFor="showPassword">Show Password</label>
                            </div>
                            <div>
                                <input id="persist" type="checkbox" checked={persist} onChange={() => setPersist(p => !p)} />
                                <label htmlFor="persist">Trust Device</label>
                            </div>
                        </div>

                        <div className={style.inputs}>
                            <button type="submit" disabled={!data.password || !data.username}>Sign-In</button>
                            <div className={dataError ? style.error : ""}>{dataError}</div>
                        </div>
                        <p>You don't have an account? <Link to="/sign-up">Sign-Up</Link></p>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;