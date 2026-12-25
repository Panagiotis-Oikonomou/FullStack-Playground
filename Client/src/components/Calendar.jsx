import FullCalendar from "@fullcalendar/react";
import themePlugin from "@fullcalendar/react/themes/forma";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import interactionPlugin from "@fullcalendar/react/interaction";
import listPlugin from "@fullcalendar/react/list";
import { Moon, Sun } from "lucide-react";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/forma/theme.css";
import "@fullcalendar/react/themes/forma/palettes/purple.css";
import { useState } from "react";

function Calendar() {
  const event = { title: "event 3", date: "2026-12-25" };
  const [allTheEvent, setAllTheEvent] = useState([]);
  const [darkTheme, setDarkTheme] = useState(true);

  return (
    <>

      <FullCalendar
        plugins={[themePlugin, dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        height={"100%"}
        dateClick={(e) => console.log(e.dateStr)}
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
              setAllTheEvent(p => [...p, event])
            },
          },
          darkLight: {
            click: function () { setDarkTheme(p => !p); },
            iconContent: darkTheme ? <Sun /> : <Moon />,
          }
        }}
      />
    </>
  );
}

export default Calendar;