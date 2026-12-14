import axios from "../api/axios";
import useAuth from "./useAuth";

const useLogout = () => {
    const { setAuth } = useAuth();

    const logout = async () => {
        setAuth({});
        try {
            const res = await axios.get("/public/logout");
        }
        catch (error) {
            console.error(error);
        }
    }

    return logout;
}

export default useLogout;