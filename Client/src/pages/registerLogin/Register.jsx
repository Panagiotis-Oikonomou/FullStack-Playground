import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import style from "./RegisterLogin.module.css";

function Register() {
    const [data, setData] = useState({ username: "", password: "" });
    const [dataError, setDataError] = useState({ username: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => { document.title = "Sign-Up" }, []);

    function checkData(e) {
        const { name, value } = e.target;
        let err = "";
        const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^a-zA-Z0-9]).+$/;
        const spaceRegex = /\s/;

        if (value.length === 0) err = "";

        else if (value.length < 5 || value.length > 15) err = `Your ${name} needs to be between 5 and 15 characters`;

        else if (name === "password" && !passwordRegex.test(value)) err = "Your password needs to have at least one capital letter,  one lower letter, numbers and special characters."
        else if (spaceRegex.test(value)) err = "Your can't have spaces."

        setData(p => ({ ...p, [name]: value }));
        setDataError(p => ({ ...p, [name]: err }));
    }

    function register(e){
        e.preventDefault();
        // more
    }

    return (
        <div className={style.container}>
            <div className={style.title}>
                <h1>Sign-Up</h1>
            </div>

            <div className={style.all}>
                <div className={style.register}>
                    <form className={style.formContainer} onSubmit={register}>
                        <div className={style.inputs}>
                            <label htmlFor="username">Username</label>
                            <input id="username" type="text" name="username" value={data.username} onChange={checkData} required />
                            <div className={dataError.username ? style.error : ""}>{dataError.username}</div>
                        </div>
                        <div className={style.inputs}>
                            <label htmlFor="password">Password</label>
                            <input id="password" type={showPassword ? "text" : "password"} name="password" value={data.password} onChange={checkData} required />
                            <div>
                                <input id="showPassword" type="checkbox" value={showPassword} checked={showPassword} onChange={() => setShowPassword(p => !p)} />
                                <label htmlFor="showPassword">Show Password</label>
                            </div>
                            <div className={dataError.password ? style.error : ""}>{dataError.password}</div>
                        </div>

                        <button type="submit" disabled={dataError.password || dataError.username}>Sign-Up</button>
                        <p>You already have an account? <Link to="/sign-in">Sign-In</Link></p>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Register;