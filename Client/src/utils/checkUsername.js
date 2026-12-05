import debounce from "lodash/debounce";
import axios from "../api/axios";

export const checkUsername = (setErrors) => debounce(async (username) => {
    try {
        const res = await axios.get(`/validate/username?username=${encodeURIComponent(username)}`);

        if(res.data.exists) setErrors(prev => ({...prev, username: "There is a user with this username."}));

    } catch (err) {
        console.log(err.message);
    }
}, 500);