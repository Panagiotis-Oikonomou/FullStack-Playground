import { Route, Routes, Navigate } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import RPS from "./pages/games/RPS";
import TicTacToe from "./pages/games/TicTacToe";
import SecretSanta from "./pages/fun/SecretSanta";
import ToDoList from "./pages/work/toDo/ToDoList";
import MyToDoLists from "./pages/work/toDo/MyToDoLists";
import Register from "./pages/registerLogin/Register";
import Login from "./pages/registerLogin/Login";

import RequireAuth from "./components/routing/RequireAuth";
import Layout from "./components/layout/Layout";
import PersistLogin from "./components/routing/PersistLogin";
import Schedule from "./pages/work/schedule/Schedule";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route element={<PersistLogin />}>
          <Route path="/" element={<Home />}></Route>

          <Route element={<RequireAuth />}>
            <Route path="/my-to-do-lists" element={<MyToDoLists />}></Route>
            <Route path="/to-do-list/:type/:name/:listid" element={<ToDoList />}></Route>
          </Route>
        </Route>

        <Route path="/schedule" element={<Schedule />}></Route>
        <Route path="/sign-up" element={<Register />}></Route>
        <Route path="/sign-in" element={<Login />}></Route>

        <Route path="/rock_paper_scissors" element={<RPS />}></Route>
        <Route path="/tictactoe" element={<TicTacToe />}></Route>
        <Route path="/secret-santa" element={<SecretSanta />}></Route>

        <Route path="/*" element={<Navigate to="/" />}></Route>
      </Route>
    </Routes>
  )
}

export default App