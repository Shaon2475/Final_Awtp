# Lab 01 - Student Dashboard (React)

## Run it
1. Install Node.js (https://nodejs.org)
2. In this folder run:
   npm install
   npm run dev
3. Open the link shown in the terminal (usually http://localhost:5173)

## Folder guide
src/
  main.jsx                  starts React
  App.jsx                   puts everything together (Task 5)
  styles.css                design tokens + all styling (Task 4)
  components/
    StudentCard.jsx         Task 1
    CourseTag.jsx           Task 2
    StatBadge.jsx           Task 3
    DashboardHeader.jsx     Task 4

## Data flow
App (has the student data)
 -> StudentCard (name, id, avatar, gpa, major, courses)
     -> StatBadge (label, value)
     -> CourseTag (courseName, color)
