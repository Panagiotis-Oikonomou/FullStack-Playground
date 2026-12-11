import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import style from "./RegisterLogin.module.css";
import axios from "../../api/axios";
import { checkUsername as cU } from "../../utils/checkUsername";

function Register() {
    const [data, setData] = useState({ username: "", password: "" });
    const [dataError, setDataError] = useState({ username: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const [serverError, setServerError] = useState("");
    const navigate = useNavigate();
    const checkUsername = cU(setDataError);

    useEffect(() => { document.title = "Sign-Up" }, []);

    function checkData(e) {
        const { name, value } = e.target;
        let err = "";
        const val = value.trim();
        const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^a-zA-Z0-9]).+$/;
        const spaceRegex = /\s/;

        if (val.length === 0) err = "";

        else if (val.length < 5 || val.length > 15) err = `Your ${name} needs to be between 5 and 15 characters`;

        else if (name === "password" && !passwordRegex.test(val)) err = "Your password needs to have at least one capital letter,  one lower letter, numbers and special characters."
        else if (spaceRegex.test(val)) err = "Your can't have spaces."

        if (name === "username") checkUsername(val);

        setData(p => ({ ...p, [name]: val }));
        setDataError(p => ({ ...p, [name]: err }));

    }

    async function register(e) {
        e.preventDefault();
        try {
            const res = await axios.post("/public/register", data);
            if (res.status === 201) navigate("/sign-in");
        } catch (error) {
            setServerError(error.response?.data?.message);
        }
    }

    return (
        <div className={style.container}>
            <div className={style.title}>
                <h1>Sign-Up</h1>
            </div>

            <div className={style.all}>
                <div className={style.register}>
                    <form className={style.formContainer} onSubmit={register}>
                        <div className={serverError ? style.error : ""}>{serverError}</div>
                        <div className={style.inputs}>
                            <label htmlFor="username">Username</label>
                            <input id="username" type="text" name="username" value={data.username} onChange={checkData} required autoComplete="off" />
                            <div className={dataError.username ? style.error : ""}>{dataError.username}</div>
                        </div>
                        <div className={style.inputs}>
                            <label htmlFor="password">Password</label>
                            <input id="password" type={showPassword ? "text" : "password"} name="password" value={data.password} onChange={checkData} required />
                            <div>
                                <input id="showPassword" type="checkbox" value={showPassword} checked={showPassword} onChange={() => setShowPassword(p => !p)} required autoComplete="off" />
                                <label htmlFor="showPassword">Show Password</label>
                            </div>
                            <div className={dataError.password ? style.error : ""}>{dataError.password}</div>
                        </div>

                        <button disabled={dataError.password || dataError.username}>Sign-Up</button>
                        <p>You already have an account? <Link to="/sign-in">Sign-In</Link></p>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Register;