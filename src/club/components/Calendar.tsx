import React from "react";
import FullCalendar, {EventClickArg } from '@fullcalendar/react' // must go before plugins
import dayGridPlugin from '@fullcalendar/daygrid' // a plugin!
import interactionPlugin, { DateClickArg } from "@fullcalendar/interaction" // needed for dayClick

interface ICalendarProps {
    
}

const Calendar:React.FC<ICalendarProps> = (props) => {

    const handleEventClick = (arg:EventClickArg):void => {
        console.debug(arg.event.id);
    }
    const handleDateCLicked = (arg:DateClickArg):void => {
        console.debug(arg);
    }

    return (
        <React.Fragment>
            <div className="p-4 mb-5 bg-light">
            <FullCalendar
                plugins={[dayGridPlugin, interactionPlugin]}
                events={[
                    {title: "Kylling turnering", date:"2021-10-12", color:"maroon", id:"1", groupId:"KLUB"},
                    {title: "Klubmesterskab ", date:"2021-10-15", color:"navy", id:"2", groupId:"KLUB"},
                    {title: "Træning", date:"2021-10-13", id:"3", classNames:"p-2 mx-0 bg-success"},
                    {title: "Klub aften", date:"2021-10-11", id:"4",  classNames:"p-2 mx-0 bg-success", textColor:"#FFF",  groupId:"KLUB"}
                ]}
                dateClick={handleDateCLicked}
                eventClick={handleEventClick}
                themeSystem='bootstrap'
                locale="da-DK"
                showNonCurrentDates={false}

            />
            </div>
        </React.Fragment>
    );
}

export default Calendar;