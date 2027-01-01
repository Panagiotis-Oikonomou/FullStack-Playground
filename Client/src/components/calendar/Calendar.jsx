import FullCalendar from "@fullcalendar/react";
import themePlugin from "@fullcalendar/react/themes/forma";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import interactionPlugin from "@fullcalendar/react/interaction";
import listPlugin from "@fullcalendar/react/list";
import { ArrowBigDownDash, ArrowBigUpDash, Moon, Sun } from "lucide-react";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/forma/theme.css";
import "@fullcalendar/react/themes/forma/palettes/purple.css";
import { useState, useEffect, useRef } from "react";
import style from "./Calendar.module.css";

function Calendar() {
  // const event = { title: "event 3", start: "2026-12-25T12:30:00Z", allDay: false, end: "2026-12-26T13:30:00Z" };
  // const event = { title: "event 3", daysOfWeek: [0, 3] }; //for specific days for the whole calendar
  // const event = { title: "event 3", startTime: "05:00", daysOfWeek: [0] }; //for specific time that it starts
  const event = { title: "event 3", groupId: "1", start: "2026-12-25T13:30:00Z", end: "2026-12-27" }; //for specific time that it starts
  const [allTheEvent, setAllTheEvent] = useState([]);
  const [darkTheme, setDarkTheme] = useState(true);
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [showEventDetails, setShowEventDetails] = useState(false);
  const addRef = useRef(null);
  const eventDetailsRef = useRef(null);
  const [hours, setHours] = useState([]);
  const [mins, setMins] = useState([]);
  const [hoursIndex, setHoursIndex] = useState(0);
  const [minsIndex, setMinsIndex] = useState(0);
  const [noTime, setNoTime] = useState(false);

  useEffect(() => {
    const handleAddClickOutside = (event) => {
      if (addRef.current && !addRef.current.contains(event.target)) setShowAddEvent(false);
    }
    document.addEventListener('mousedown', handleAddClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleAddClickOutside);
    }
  }, []);

  useEffect(() => {
    const handleEventClickOutside = (event) => {
      if (eventDetailsRef.current && !eventDetailsRef.current.contains(event.target)) setShowEventDetails(false);
    }
    document.addEventListener('mousedown', handleEventClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleEventClickOutside);
    }
  }, []);

  useEffect(() => {
    const fillHoursMins = () => {
      for (let i = 0; i < 60; i++) {
        const value = i < 10 ? "0" + i : "" + i;
        if (i < 24) {
          hours.push(value);
        }
        mins.push(value);
      }
    }
    fillHoursMins();
  }, []);


  function changeHoursMins(type, direction) {
    let i;
    if (type === "h") {
      if (direction === "u") i = hoursIndex === hours.length - 1 ? 0 : hoursIndex + 1;
      else i = hoursIndex === 0 ? hours.length - 1 : hoursIndex - 1;
      setHoursIndex(i);
    }
    else {
      if (direction === "u") i = minsIndex === mins.length - 1 ? 0 : minsIndex + 1;
      else i = minsIndex === 0 ? mins.length - 1 : minsIndex - 1;
      setMinsIndex(i);
    }
  }

  return (
    <>
      {/* const date = new Date(dateStr + 'T00:00:00'); */}
      {/* <div>
                <button onClick={() => controller.nextYear()}>{buttons.nextYear.text}</button>
                <button onClick={() => controller.prevYear()}>{buttons.prevYear.text}</button>
                <button onClick={() => setAllTheEvent(p => [...p, event])}>Add an event</button>
                <div>Title {controller.view?.title}</div>
            </div> */}

      <FullCalendar
        plugins={[themePlugin, dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        // eventAdd={(e) => {console.log(e.event)}}
        // eventReceive={(e) => {console.log(e.event)}}
        events={allTheEvent}
        // eventClick={(e) => { setAllTheEvent(p => p.filter(k => k.groupId !== e.event.groupId)); console.log(e.event) }}
        eventClick={() => setShowEventDetails(true)}
        height={"100%"}
        editable={true}
        timeZone="local"
        dateClick={(e) => console.log(e.view)}
        colorScheme={darkTheme ? "dark" : "light"}
        headerToolbar={{
          start: 'add today prevYear,prev,next,nextYear darkLight',
          center: 'title',
          end: 'dayGridMonth,dayGridWeek,listWeek',
        }}
        buttons={{
          add: {
            text: 'Add Event',
            isPrimary: true,
            click() {
              setAllTheEvent(p => [...p, event]);
              setShowAddEvent(true);
            },
          },
          darkLight: {
            click: function () { setDarkTheme(p => !p); },
            iconContent: darkTheme ? <Sun /> : <Moon />,
          }
        }}
      />
      {showAddEvent && (
        <div ref={addRef} className={darkTheme ? style.addEventContainerDark : style.addEventContainerLight}>
          <div className={style.insideAddEvent}>
            <h3>Add Event</h3>
            <div className={style.hoursMinsContainer}>
              <div className={style.hoursMinsHiding}>
                {hoursIndex === 0 ? "23" : hours[hoursIndex - 1]} | {minsIndex === 0 ? "59" : mins[minsIndex - 1]}
              </div>
              <div className={style.hoursMins}>
                <div className={style.arrows}>
                  <button className={style.arrow} disabled={noTime} onClick={() => changeHoursMins("m", "d")}>
                    <ArrowBigUpDash onClick={() => changeHoursMins("h", "u")} />
                  </button>
                  <button className={style.arrow} disabled={noTime} onClick={() => changeHoursMins("m", "d")}>
                    <ArrowBigDownDash onClick={() => changeHoursMins("h", "d")} />
                  </button>
                </div>
                | {hours[hoursIndex]} : {mins[minsIndex]} |
                <div className={style.arrows}>
                  <button className={style.arrow} disabled={noTime} onClick={() => changeHoursMins("m", "d")}>
                    <ArrowBigUpDash onClick={() => changeHoursMins("m", "u")} />
                  </button>
                  <button className={style.arrow} disabled={noTime} onClick={() => changeHoursMins("m", "d")}>
                    <ArrowBigDownDash />
                  </button>
                </div>
              </div>
              <div className={style.hoursMinsHiding}>
                {hoursIndex === hours.length - 1 ? "00" : hours[hoursIndex + 1]} | {minsIndex === mins.length - 1 ? "00" : mins[minsIndex + 1]}
              </div>
              <div className={style.allDayLabel}>
                <input type="checkbox" checked={noTime} onChange={() => setNoTime(t => !t)} id="noTime" />
                <label htmlFor="noTime">All day</label>
              </div>
            </div>
          </div>
        </div>
      )}

      {showEventDetails && (
        <div ref={eventDetailsRef} className={style.eventContainer}>
          <div className={style.insideEvent}>
            Event
          </div>
        </div>
      )}
    </>
  );
}

export default Calendar;