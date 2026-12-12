type WeekInfo = {
  weeknumber: number;
  year: number;
};

type WeekdayInfo = {
  datetxt: string;
  dateobj: Date;
  monthname: string;
  monthnumber: string;
};

export function getmonthnumber(date: string): string {
  let month = date.slice(5, 7);
  return month;
}

export function getmonthname(month: string | number, year: string | number): string {
  //  console.log(date, 'date in getmonthname')
  //   let month = date.slice(5, 7);
  //  let year = date.slice(0, 4);
  if (month && year) {
    let monthinno = parseInt(month as string, 10);
    let yearinno = parseInt(year as string, 10);
    let monthname = new Date(yearinno, monthinno - 1).toLocaleString(
      "default",
      { month: "long" }
    );
    return monthname;
  } else {
    return "";
  }
}
export function daysinmonth2(month: string, year: string): number {
  /*   console.log(date, 'date in daysinmonth1')
    console.log(typeof date, 'typeof date in daysinmonth1')
    let month = date.slice(5, 7); */
  let monthinno = parseInt(month);
  // let year = date.slice(0, 4);
  let yearinno = parseInt(year);

  let daysinmonth1 = new Date(yearinno, monthinno, 0).getDate();
  return daysinmonth1;
}
export function getdayofweek(date: string): number {
  //console.log(date, 'date in getdayofweek')
  let day = date.slice(8, 10);
  let month = date.slice(5, 7);
  let year = date.slice(0, 4);
  let dayinno = parseInt(day);
  let monthinno = parseInt(month);
  let yearinno = parseInt(year);
  let dayofweek = new Date(yearinno, monthinno - 1, dayinno).getDay();
  // console.log(dayofweek, 'dayofweek in getdayofweek')
  return dayofweek;
}

export function getdayname(dayofweek: number): string {
  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  let dayname = days[dayofweek];
  return dayname;
}

const DAY_MS = 86400000;

// Monday (in UTC) of a given ISO week. 4 January is always in ISO week 1.
function isoWeekStartUTC(year: number, week: number): number {
  const jan4 = Date.UTC(year, 0, 4);
  const jan4Dow = (new Date(jan4).getUTCDay() + 6) % 7; // Mon = 0
  return jan4 - jan4Dow * DAY_MS + (week - 1) * 7 * DAY_MS;
}

// The ISO week number and week-year a UTC timestamp falls in. The week-year is
// not always the calendar year: 1 January 2027 belongs to week 53 of 2026.
function isoWeekOfUTC(ms: number): WeekInfo {
  const dow = (new Date(ms).getUTCDay() + 6) % 7; // Mon = 0
  const thursday = ms + (3 - dow) * DAY_MS;
  const weekYear = new Date(thursday).getUTCFullYear();
  return {
    weeknumber: Math.round((thursday - isoWeekStartUTC(weekYear, 1)) / (7 * DAY_MS)) + 1,
    year: weekYear,
  };
}

// The first day of the display row a timestamp sits in.
function rowStartUTC(ms: number, weekstartssunday: boolean): number {
  const offset = weekstartssunday ? 0 : 1;
  return ms - ((new Date(ms).getUTCDay() - offset + 7) % 7) * DAY_MS;
}

/**
 * The weeks a month's calendar needs, as { weeknumber, year } pairs.
 *
 * Everything here is UTC integer arithmetic. The previous version walked local
 * Date objects and read them back with toISOString(), which shifted the whole
 * grid by one column in any timezone at or behind UTC and lost or duplicated a
 * day across a DST change. It also had a hard-coded "last week is 52", so a
 * January whose first days belong to week 53 of the previous year — January
 * 2027 and January 2028 — produced the weeks of the *following* year and
 * rendered a month with none of its own days in it.
 */
export function getWeeksInMonth(
    month: string | number,
    year: string | number,
    weekstartssunday: boolean = false
): WeekInfo[] {
    const monthinno = parseInt(month as string, 10);
    const yearinno = parseInt(year as string, 10);

    const firstDay = Date.UTC(yearinno, monthinno - 1, 1);
    const lastDay = Date.UTC(yearinno, monthinno, 0);

    const firstRow = rowStartUTC(firstDay, weekstartssunday);
    const lastRow = rowStartUTC(lastDay, weekstartssunday);

    const weeks: WeekInfo[] = [];
    for (let ms = firstRow; ms <= lastRow; ms += 7 * DAY_MS) {
        // A Sunday-start row is identified by the ISO week of the Monday after it,
        // so makearrayofdatesfromWeek can rebuild exactly the same seven days.
        weeks.push(isoWeekOfUTC(weekstartssunday ? ms + DAY_MS : ms));
    }
    return weeks;
}

/**
 * The seven days of one week, as YYYY-MM-DD strings. Pass the same
 * `weekstartssunday` that getWeeksInMonth was given.
 */
export function makearrayofdatesfromWeek(
    weeknumber: string | number,
    year: string | number,
    monthnumber: string | number,
    monthname: string,
    weekstartssunday: boolean = false
): WeekdayInfo[] {
    const weeknumber1 = parseInt(weeknumber as string, 10);
    const yearinno = parseInt(year as string, 10);

    let start = isoWeekStartUTC(yearinno, weeknumber1);
    if (weekstartssunday) {
        start -= DAY_MS; // the Sunday before that Monday
    }

    const weekdays: WeekdayInfo[] = [];
    for (let i = 0; i < 7; i++) {
        const ms = start + i * DAY_MS;
        const currentdayclean = new Date(ms);
        const cleanyes = currentdayclean.toISOString().slice(0, 10);

        weekdays.push({
            datetxt: cleanyes,
            dateobj: currentdayclean,
            monthname: getmonthname(cleanyes.slice(5, 7), cleanyes.slice(0, 4)),
            monthnumber: getmonthnumber(cleanyes),
        });
    }
    return weekdays;
}

export function convertDMY2YMD(date: string): string {
  if (date) {
    let datearray = date.split("-");
    let day = datearray[0];
    let month = datearray[1];
    let year = datearray[2];
    let newdate = `${year}-${month}-${day}`;
    return newdate;
  } else {
    return "";
  }
}
export function convertMDY2YMD(date: string): string {
  if (date) {
    let datearray = date.split("-");
    let month = datearray[0];
    let day = datearray[1];
    let year = datearray[2];
    let newdate = `${year}-${month}-${day}`;
    return newdate;
  } else {
    return "";
  }
}

export function convertDMY2YMDarray(datearray: string[]): string[] {
  if (datearray.length > 0) {
    let count = datearray.length;
    let newdatearray: string[] = [];

    for (let i = 0; i < count; i++) {
      let date = datearray[i];
      let converted = convertDMY2YMD(date);
      newdatearray.push(converted);
    }
    return newdatearray;
  } else {
    return [];
  }
}

export function convertMDY2YMDarray(datearray: string[]): string[] {
  if (datearray.length > 0) {
    let count = datearray.length;
    let newdatearray: string[] = [];

    for (let i = 0; i < count; i++) {
      let date = datearray[i];
      let converted = convertMDY2YMD(date);
      newdatearray.push(converted);
    }
    return newdatearray;
  } else {
    return [];
  }
}

//! THIS CONVERTS EVERYTHING TO YYYY-MM-DD - to system
export function convertTOSYSTEMFormat(format: string, date: string): string {
  if (date) {
    if (format === "DDMMYYYY") {
      return convertDMY2YMD(date);
    } else if (format === "YYYYMMDD") {
      return date;
    } else if (format === "MMDDYYYY") {
      return convertMDY2YMD(date);
    }
  }
}

//! CONVERT FROM SYSTEM FORMAT TO DMY OR MDY

export const convertFromSystemFormattodesiredformat = (
  format: string,
  date: string
): string => {
  if (date) {
    if (format === "DDMMYYYY") {
      return convertYMD2DMY(date);
    } else if (format === "YYYYMMDD") {
      return date;
    } else if (format === "MMDDYYYY") {
      return convertYMD2MDY(date);
    }
  }
  // return "";
};

export function convertYMD2DMY(date: string): string {
  if (date) {
    let datearray = date.split("-");
    let year = datearray[0];
    let month = datearray[1];
    let day = datearray[2];
    let newdate = `${day}-${month}-${year}`;
    return newdate;
  } else {
    return "";
  }
}
export function convertYMD2MDY(date: string) {
  if (date) {
    let datearray = date.split("-");
    let year = datearray[0];
    let month = datearray[1];
    let day = datearray[2];
    let newdate = `${month}-${day}-${year}`;
    return newdate;
  }
}

/*DO NEXT   const convertYMD2DMYarray = (datearray) => {  //date is string,  return string 
    //convert to dd-mm-yyyy
    if(
      datearray.length > 0
    ) {
      let count = datearray.length;
      let newdatearray: string[] = [];

      for(let i = 0; i < count; i++) {
        let date = datearray[i];
        let converted = convertYMD2DMY(date);
        newdatearray.push(converted);
      }
      return newdatearray;
    }
    else {
      return '';
    }
  }  */

/* const convertYMD2DMYarray = (datearray) => {  //date is string,  return string
    //convert to dd-mm-yyyy
    if(
      datearray.length > 0
    ) {
      let count = datearray.length;
      let newdatearray: string[] = [];

      for(let i = 0; i < count; i++) {
        let date = datearray[i];
        let converted = convertYMD2DMY(date);
        newdatearray.push(converted);
      }
      return newdatearray;
    }
    else {
      return '';
    }
  } */

export const validatedate = (date) => {
  let validORnot;
  //  let datePattern = /^(((0)[0-9])|((1)[0-2]))(-)([0-2][0-9]|(3)[0-1])(-)\d{4}$/;
  let datePattern = /^\d{4}-(0[1-9]|1[0-2])-([0-2][0-9]|3[0-1])$/;
  validORnot = datePattern.test(date);
  return validORnot;
};
export const validatedateArray = (datearray) => {
  //split array on comma,
  let checkifvalidonitsown = validatedate(datearray);
  if (checkifvalidonitsown) {
    return true;
  } else {
    //split see IF DATES ARE VALID INSIDE
    let split = datearray.split(",");
    let countsplit = split.length;
    let validcount = 0;
    if (countsplit > 0) {
      for (let i = 0; i < countsplit; i++) {
        let date = split[i];
        let dateisvalid = validatedate(date);
        if (dateisvalid) {
          validcount++;
        }
      }
      if (validcount === countsplit) {
        return true;
      } else {
        return false;
      }
    }
  }
};
