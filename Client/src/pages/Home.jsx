import style from "./Home.module.css";
import rockPaperScissors from "../assets/images/rockPaperScissors/Rock-paper-scissors.png";
import ticTacToe from "../assets/images/ticTacToe/ticTacToe.png";
import secretSanta from "../assets/images/secretSanta/secretSanta.png";
import toDoList from "../assets/images/toDoList/toDoList.png";
import yearlyPlanner from "../assets/images/yearlyPlanner/yearlyPlanner.png";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import useAuth from "../hooks/useAuth";
import useLogout from "../hooks/useLogout";
import HomeCard from "../components/ui/HomeCard";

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
        <HomeCard title={"Rock-Paper-Scissors"} image={rockPaperScissors} auth={auth} route={"/rock_paper_scissors"} protect={false} />
        <HomeCard title={"Tic-Tac-Toe"} image={ticTacToe} auth={auth} route={"/tictactoe"} protect={false} />
        <HomeCard title={"Secret Santa"} image={secretSanta} auth={auth} route={"/secret-santa"} protect={false} />
        <HomeCard title={"To Do List"} image={toDoList} auth={auth} route={"/my-to-do-lists"} protect={true} />
        <HomeCard title={"Yearly Planner"} image={yearlyPlanner} auth={auth} route={"/schedule"} protect={false} />
      </div>
    </div>
  )
}

export default Home