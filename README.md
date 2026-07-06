# Campus Course Planner 🎓

A simple dashboard for keeping track of your classes, assignments, and due dates during the semester. Everything saves to your browser's localStorage, so there's no account, no backend, and nothing to set up — just open it and start planning.

![screenshot](screenshot.png)

*(Screenshot coming soon — run it locally to see it in action.)*

## Why I built this

I made this to practice React and to solve an actual problem I kept running into: my assignments were scattered across the class portal, paper syllabi, and random notes on my phone. I wanted one page where I could see every class I'm taking, what's due this week, and what I'm behind on.

It also turned out to be a really good project for learning how React state works, since basically everything in the app (classes, assignments, filters, forms) is state that has to stay in sync.

## Features

- Add, edit, and delete classes with the professor, credit hours, meeting times, and location
- Add assignments, quizzes, exams, and projects for each class with due dates and notes
- Assignments are grouped into **Overdue**, **Upcoming**, and **Completed** so you can see what needs attention first
- Check off assignments as you finish them, or set a status (Not Started / In Progress / Complete)
- Filter schoolwork by class or by status
- Track your current grade for each class right on the class card
- Summary cards up top: active classes, total credit hours, what's due this week, and how much you've finished
- Everything is saved in localStorage automatically, so your data survives a refresh
- Comes with realistic sample data so you can try it out immediately (there's a reset button in the footer)
- Responsive layout — works on a phone between classes too

## Tech stack

- [React](https://react.dev/) (with Vite)
- [Tailwind CSS](https://tailwindcss.com/)
- Plain JavaScript
- localStorage for persistence — no backend, no API keys

## Running it locally

You'll need Node.js installed. Then:

```bash
git clone https://github.com/aliciamcummings03/campus-course-planner.git
cd campus-course-planner
npm install
npm run dev
```

Open the local URL Vite prints out (usually http://localhost:5173).

## What I learned

- How to lift state up to a parent component and pass handlers down as props. `App.jsx` owns all the data and the smaller components just render it, which took a while to click but made everything way easier to reason about.
- Using `useEffect` to sync state to localStorage, and lazy `useState` initializers to load it back without a flash of empty content.
- Controlled form inputs, and reusing one form component for both "add" and "edit" mode.
- JavaScript dates are painful. `new Date("2026-07-06")` parses as UTC and can show the wrong day depending on your timezone — I lost an evening to that one.
- Building a responsive layout with Tailwind's grid utilities instead of writing media queries by hand.

## Future improvements

- [ ] Calendar view for the month
- [ ] Dark mode
- [ ] GPA calculator (I already have grades and credit hours, so this is mostly math)
- [ ] Assignment reminders / notifications
- [ ] Export the class schedule as a PDF
- [ ] Better grade tracking, like weighted categories per class
- [ ] Maybe user accounts and syncing someday, but localStorage covers what I need for now

---

Built by Alicia, one late study night at a time ☕
