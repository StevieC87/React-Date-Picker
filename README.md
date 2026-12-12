# React Date Picker

A date picker for React: pick one date, several dates, or a range. The week can start on
Monday or Sunday. No dependencies besides React (17 or later).

## 1. Install

```sh
npm install datepickerreactjs
```

---

## 2. Import in Your File

```js
import Datepicker from "datepickerreactjs";
import "datepickerreactjs/style.css";
import { useState } from "react";
```

---

## 3. Define Datepicker Type

- **Single Date Only:**
  ```js
  const [multiple, setMultiple] = useState("");
  ```
- **Multiple Dates:**
  ```js
  const [multiple, setMultiple] = useState("yes");
  ```
- **Range:**
  ```js
  const [multiple, setMultiple] = useState("range");
  ```

---

## 4. State to Store Values

- **Single Date:**
  ```js
  const [selecteddate, setSelecteddate] = useState("");
  ```
- **Multiple Dates / Range:**
  ```js
  const [selecteddatesMulti, setSelecteddatesMulti] = useState([]);
  ```

---

## 5. Callback Function

What `onDateChange` gives you depends on the mode:

- **Single:** one date as a string, `"2026-03-14"`.
- **Multiple:** an array of every date picked.
- **Range:** an array of **every day** from the first to the last, oldest first, not
  just the two ends. Picking the same day twice gives an array of that one day.

```js
const handleDateChange = (newdate) => {
  if (typeof newdate === "object") {
    setSelecteddatesMulti(newdate);
  } else {
    setSelecteddate(newdate);
  }
};
```

---

## 6. Use the Datepicker Component

Set the date format (`DDMMYYYY`, `MMDDYYYY`, or `YYYYMMDD`). This is what will be displayed in the input form.

Nota bene: Dates in state are always stored as `yyyy-mm-dd`.

You can set it the week to start on Sunday or Monday by setting true/false to this prop: weekstartssunday={false} Or weekstartssunday={true}

```jsx
<Datepicker
  onDateChange={handleDateChange}
  dateprop={
    multiple === "yes" || multiple === "range"
      ? selecteddatesMulti
      : selecteddate
  }
  multipleprop={multiple}
  format="DDMMYYYY"
  weekstartssunday={false}
/>
```

---

## 7. Complete Example

```jsx
import { useState } from "react";
import Datepicker from "datepickerreactjs";
import "datepickerreactjs/style.css";

function App() {
  const [multiple, setMultiple] = useState("range"); // "yes" or "range" for multiple selection, empty string for single date
  const [selecteddate, setSelecteddate] = useState("");
  const [selecteddatesMulti, setSelecteddatesMulti] = useState([]);

  const handleDateChange = (newdate) => {
    if (typeof newdate === "object") {
      setSelecteddatesMulti(newdate);
    } else {
      setSelecteddate(newdate);
    }
  };

  return (
    <>
      <Datepicker
        onDateChange={handleDateChange}
        dateprop={
          multiple === "yes" || multiple === "range"
            ? selecteddatesMulti
            : selecteddate
        }
        multipleprop={multiple}
        format="DDMMYYYY"
              weekstartssunday={false}
      />
    </>
  );
}

export default App;
```

---

## Without npm

You can copy the `src/datepicker/` folder into your project instead and import
`./datepicker/Datepicker.jsx` and `./datepicker/Datepicker.css`. `daypickerjs.ts` in it is
TypeScript, so your build tool must compile `.ts` files (Vite and Next.js both do).

## Licence

MIT
