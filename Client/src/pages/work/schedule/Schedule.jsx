import style from "./Schedule.module.css";
import Calendar from "../../../components/calendar/Calendar";

function Schedule() {

  return (
    <div className={style.container}>
      <div className={style.title}>
        <h1>Schedule</h1>
      </div>

      <div className={style.all}>
        <Calendar />
      </div>
    </div>
  );
}

export default Schedule;