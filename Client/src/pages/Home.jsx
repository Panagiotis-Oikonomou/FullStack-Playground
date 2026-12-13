import style from "./Home.module.css";
import rockPaperScissors from "../assets/images/rockPaperScissors/Rock-paper-scissors.png";
import ticTacToe from "../assets/images/ticTacToe/ticTacToe.png";
import secretSanta from "../assets/images/secretSanta/secretSanta.png";
import toDoList from "../assets/images/toDoList/toDoList.png";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import useAuth from "../hooks/useAuth";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import axios from "../api/axios";

function Home() {
    useEffect(() => { document.title = "Home" }, []);
    const { auth, setAuth } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const axiosPrivate = useAxiosPrivate();

    async function logout(){
        try {
            const res = await axios.get("/public/logout");
            if(res.status === 204) setAuth({});
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        const getUsers = async () => {
            try{const res = await axiosPrivate.get("/users");
            console.log(res.data);}
            catch(err){
                navigate("/sign-in", {state: {from: location}, replace: true});
            }
        }

        getUsers();
    }, []);

    return (
        <div className={style.container}>
            <div className={style.title}>
                <h1 className={style.t}>FullStack-Playground</h1>
                <div className={style.buttons}>
                    {auth.usr
                        ? (<button onClick={logout}>Logout</button>)
                        : <>
                            <button onClick={() => navigate("/sign-up")}>Sign-Up</button>
                            <button onClick={() => navigate("/sign-in")}>Sign-In</button>
                        </>
                    }
                </div>
            </div>

            <div className={style.all}>
                <div className={style.other}>
                    <Link to="/rock_paper_scissors" className={style.insideOther}>
                        <div className={style.eachOther}>
                            <img src={rockPaperScissors} />
                        </div>
                        <div className={style.projectTitle}>Rock-Paper-Scissors</div>
                    </Link>
                </div>

                <div className={style.other}>
                    <Link to="/tictactoe" className={style.insideOther}>
                        <div className={style.eachOther}>
                            <img src={ticTacToe} />
                        </div>
                        <div className={style.projectTitle}>Tic-Tac-Toe</div>
                    </Link>
                </div>

                <div className={style.other}>
                    <Link to="/secret-santa" className={style.insideOther}>
                        <div className={style.eachOther}>
                            <img src={secretSanta} />
                        </div>
                        <div className={style.projectTitle}>Secret Santa</div>
                    </Link>
                </div>

                <div className={style.other}>
                    <Link to="/my-to-do-lists" className={style.insideOther}>
                        <div className={style.eachOther}>
                            <img src={toDoList} />
                        </div>
                        <div className={style.projectTitle}>To Do List</div>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Home
