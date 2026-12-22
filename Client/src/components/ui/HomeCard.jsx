import style from "./HomeCard.module.css";
import { Link } from "react-router-dom";
import { LockKeyhole } from "lucide-react";

function HomeCard({ title, image, auth, route, protect }) {
    return (
        <div className={style.other}>
            <Link to={route} className={style.insideOther}>
                <div className={style.eachOther}>
                    <img src={image} />
                </div>
                <div className={style.projectTitle}>
                    <div className={style.pTitle}>{title}</div>
                    {(!auth.accessToken && protect === true) && <div className={style.lock}><LockKeyhole /></div>}
                </div>
            </Link>
        </div>
    )
}

export default HomeCard;