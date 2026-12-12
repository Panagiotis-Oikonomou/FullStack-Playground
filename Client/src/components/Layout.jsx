import { Outlet } from "react-router-dom";

const Layout = () => {
    return (
        <div style={{ display: "flex", height: "100vh", overflow: "hidden"}}>
            <Outlet/>
        </div >
    )
}

export default Layout;