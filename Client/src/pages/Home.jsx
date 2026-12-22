import style from "./Home.module.css";
import rockPaperScissors from "../assets/images/rockPaperScissors/Rock-paper-scissors.png";
import ticTacToe from "../assets/images/ticTacToe/ticTacToe.png";
import secretSanta from "../assets/images/secretSanta/secretSanta.png";
import toDoList from "../assets/images/toDoList/toDoList.png";
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import useAuth from "../hooks/useAuth";
import useLogout from "../hooks/useLogout";
import { LockKeyhole } from "lucide-react";

function Home() {
    useEffect(() => { document.title = "Home" }, []);
    const { auth } = useAuth();
    const navigate = useNavigate();
    const logout = useLogout();

    async function signOut() { await logout(); }

    return (
        <div className={style.container}>
            <div className={style.title}>
                <h1 className={style.t}>FullStack-Playground</h1>
                <div className={style.buttons}>
                    {auth.accessToken
                        ? (<button onClick={signOut}>Logout</button>)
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
                        <div className={style.projectTitle}>
                            <div className={style.pTitle}>To Do List</div>
                            {!auth.accessToken && <div className={style.lock}><LockKeyhole/></div>}
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Home
