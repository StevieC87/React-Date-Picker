import React from 'react';
import { useEffect, useState, useRef } from 'react';

//import 'bootstrap-icons/font/bootstrap-icons.css';
import { getmonthnumber, getmonthname, daysinmonth2, getdayofweek, getdayname, getWeeksInMonth, makearrayofdatesfromWeek, convertYMD2DMY, convertDMY2YMD, convertDMY2YMDarray, convertMDY2YMDarray, convertFromSystemFormattodesiredformat } from './daypickerjs';

import Dialog from './Dialog.jsx'

//; ----------------------------------------------------------------------
//.DATE RELATED FUNCTIONS
const Datepicker = React.forwardRef((props, ref) => {

  const [selectedateArray, setSelecteddateArray] = useState([]);
  //this is for initial 
  const [selectedRANGEArray, setSelectedRANGEArray] = useState([]);
  const { dateprop, onDateChange, closedialogCallback, multipleprop, format, weekstartssunday } = props;
  const [isOpen, setIsOpen] = useState(false);
  const dateinputref = useRef();
  //const dialogref = useRef();

  const [selecteddate2, setSelecteddate2] = useState('');
  //-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-

  //STATES RELATED TO DATE PROP
  //-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-

  const [monthfordisplay, setMonthfordisplay] = useState(0);
  const [yearfordisplay, setYearfordisplay] = useState(0); //not sure about this


  // const[multipledatearray, setMultipledatearray] = useState([]);
  const [datepropPassed, setDatepropPassed] = useState(false);

  // FOR THE MONTHS CHANGE


  const [actuallytoday, setActuallytoday] = useState('');

  const [rangesingledayselected, setRangesingledayselected] = useState(false);

  //. SET TODAY useeffect ---------------------------
  useEffect(() => {
    let todaydatex = new Date(); //example: 2021-05-05T10:00:00.000Z
    let todayx = todaydatex.toISOString().slice(0, 10);
    setActuallytoday(todayx);

  }, [])

  //. IF PROPS PASSED -> SET Month, year, and set prop values to state
  //also triggered when date changes 
  useEffect(() => {

    let monthfromdate1;
    let yearfromdate1;
    let getdayofweekV;
    let getdaynameV;
    let datetouse;
    let getmonthnumberV;

    if (dateprop) {
      datetouse = dateprop;
      if (typeof dateprop == 'object') {
        if (dateprop.length == 0) {

          let todaydate1 = new Date(); //example: 2021-05-05T10:00:00.000Z
          let todaydateforsure = todaydate1.toISOString().slice(0, 10); // example: 2021-05-05

          datetouse = todaydateforsure;


        }
        else {
          setSelecteddateArray(dateprop);
          datetouse = dateprop[0]; //use first date in array
        }

      }
      else if (typeof dateprop == 'string') {
        datetouse = dateprop;
        setDatepropPassed(true);
      }

    }
    else if (!dateprop) {
      if (selecteddate2) {


        datetouse = selecteddate2
      }
      else if (!selecteddate2) {
        let todaydate1 = new Date(); //example: 2021-05-05T10:00:00.000Z
        let todaydateforsure = todaydate1.toISOString().slice(0, 10); // example: 2021-05-05
        datetouse = todaydateforsure;
      }
    }

    //|get month and year from date
    monthfromdate1 = datetouse.slice(5, 7); //e.g. 07d
    yearfromdate1 = datetouse.slice(0, 4); // e.g. 2024

    let monthtonumber = parseInt(monthfromdate1);
    let yeartonumber = parseInt(yearfromdate1);

    setMonthfordisplay(monthtonumber);
    setYearfordisplay(yeartonumber);
    getmonthnumberV = getmonthnumber(datetouse); //  e.g. 12
    getdayofweekV = getdayofweek(datetouse); //e.g. 1
    getdaynameV = getdayname(getdayofweekV); //e.g. monday

  }, [selecteddate2, dateprop])

  //. DUNNO WHAT THIS FOR -----------------
  useEffect(() => {
    if (datepropPassed) {
      setSelecteddate2(dateprop)
    }
  }, [datepropPassed])


  const closedialog = (newstate) => {
    setIsOpen(newstate); ``
  }



  //, ============= RANGE PICKER ==================

  const [rangestartDate, setRangestartDate] = useState('');
  const [rangeendDate, setRangeendDate] = useState('');
  //.THIS FOR RANGE PICKER
  useEffect(() => {
    if (selectedRANGEArray.length === 1) {


    }
    if (selectedRANGEArray.length === 2) {
      let firstdate = selectedRANGEArray[0];

      let enddate = selectedRANGEArray[1];

      if (firstdate === enddate) {

        setSelecteddateArray([firstdate, enddate]);
        onDateChange([firstdate]);

      }
      else {

        // "YYYY-MM-DD" parses as UTC midnight, so step it in UTC too: stepping
        // in local time skips or repeats a day where the clocks change.
        let everyday = (from, to) => {
          let dateArray = [];
          let currentDate = new Date(from);
          let end = new Date(to);
          while (currentDate <= end) {
            dateArray.push(currentDate.toISOString().slice(0, 10)); // Format as YYYY-MM-DD
            currentDate.setUTCDate(currentDate.getUTCDate() + 1);
          }
          return dateArray;
        }
        let geteverydaybetween = (startDate, endDate) => {
          if (startDate < endDate) {
            setRangestartDate(firstdate);
            setRangeendDate(enddate);
            return everyday(startDate, endDate);
          }
          else if (startDate > endDate) {
            setRangestartDate(enddate);
            setRangeendDate(firstdate);
            return everyday(endDate, startDate);
          }

        }
        let alldatesbetween = geteverydaybetween(firstdate, enddate);
        setSelecteddateArray(alldatesbetween);
        onDateChange(alldatesbetween);
      }
    }

  }, [selectedRANGEArray])



  const selectedarrayformattedforuserpreferences = (datesarray) => {
    let formatit = datesarray.map(date => {
      return convertFromSystemFormattodesiredformat(format, date);
    });

    return formatit;
  }

  //, this is for the INPUT - for display according to user prefrences - but statea always stays system format yyyy-mm-dd
  const Whattoshow = () => {
    if (!multipleprop) {
      return selecteddate2 ? convertFromSystemFormattodesiredformat(format, selecteddate2) : '';
    }
    else if (multipleprop === 'yes') {

      if (selectedateArray && selectedateArray.length > 0) {
        let formattearray = selectedarrayformattedforuserpreferences(selectedateArray);
        return formattearray.join(', ');
      }

    }
    else if (multipleprop === 'range')
      if (selectedateArray && selectedateArray.length > 0) {
        let getfirstdate = selectedateArray[0];
        let getlastdate = selectedateArray[selectedateArray.length - 1];
        let formattedfirstdate = convertFromSystemFormattodesiredformat(format, getfirstdate);
        let formattedlastdate = convertFromSystemFormattodesiredformat(format, getlastdate);

        if (selectedateArray.length === 1) {
          let formattedfirstdate = convertFromSystemFormattodesiredformat(format, selectedateArray[0]);


          return formattedfirstdate;
        }
        else {

          return `${formattedfirstdate} - ${formattedlastdate}`;
        }
        /* else if (selectedateArray[0] === selectedateArray[1]) {
        //   alert('single day selected');
        let formattedfirstdate = convertFromSystemFormattodesiredformat(format, selectedateArray[0]);
        let formattedlastdate = convertFromSystemFormattodesiredformat(format, selectedateArray[1]);

        return formattedfirstdate;
      } */
      }


  }

  return (
    <>
      {/* THIS IS THE INPUT FIELD  */}
      <div className="datepickerwrapper" >

        <div className="datepickerformgroupdiv" onClick={() => setIsOpen(true)}>
          <input
            /* ref={dateinputref} */
            className="datepickerinput datepinput"
            type="text"
            name="datepicker"
            id="datepickerinput"
            value={
              Whattoshow() ?? ""
            }
            /* convertYMD2DMY(selecteddate2) convertYMD2DMYarray(selectedateArray)   */
            aria-label="Datepicker" onClick={() => setIsOpen(true)}
            // onChange={e => onchangeinput(e)}
            onChange={() => {
            }}
          />
          <svg
            style={{ zIndex: '200', width: '20px', height: '20px', backgroundColor: 'white' }} id="calendaricon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-calendar3 bi inputicon" viewBox="0 0 16 16">
            <path d="M14 0H2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2M1 3.857C1 3.384 1.448 3 2 3h12c.552 0 1 .384 1 .857v10.286c0 .473-.448.857-1 .857H2c-.552 0-1-.384-1-.857z" />
            <path d="M6.5 7a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m-9 3a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m-9 3a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2" />
          </svg>

        </div>
        {/* THIS IS THE DIALOG  */}
        {isOpen && (
          <Dialog
            monthfordisplay={monthfordisplay}
            setMonthfordisplay={setMonthfordisplay}
            yearfordisplay={yearfordisplay}
            setYearfordisplay={setYearfordisplay}
            selectedateArray={selectedateArray}
            setSelecteddateArray={setSelecteddateArray}
            selectedRANGEArray={selectedRANGEArray}
            setSelectedRANGEArray={setSelectedRANGEArray}
            selecteddate2={selecteddate2}
            setSelecteddate2={setSelecteddate2}
            onDateChange={onDateChange}
            closedialog={closedialog}
            multipleprop={multipleprop}
            actuallytoday={actuallytoday}
            format={format}
            weekstartssunday={weekstartssunday}
            rangestartDate={rangestartDate}
            rangeendDate={rangeendDate}
            setRangestartDate={setRangestartDate}
            setRangeendDate={setRangeendDate}
            setRangesingledayselected={setRangesingledayselected}
          />
        )}
      </div>
    </>
  )
})

Datepicker.displayName = 'Mydaypicker2';
export default Datepicker;
