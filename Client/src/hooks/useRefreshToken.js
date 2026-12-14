import axios from "../api/axios";
import useAuth from "./useAuth";

function useRefreshToken() {
    const {setAuth} = useAuth();
    async function refresh(){
        const res = await axios.get("/refresh", );
        setAuth(prev => {
            console.log(prev);
            console.log(res.data.accessToken);
            return {...prev, accessToken: res.data.accessToken, usr: res.data.username};
        });
        return res.data.accessToken;
    }
    return refresh;
}

export default useRefreshToken;