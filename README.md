# Sunshine Gym Tracker

Write down each gym visit: when you came, what you trained, and how often you really go.

**Live page:** https://vaishnavikillamsetty.github.io/sunshine-gym-tracker/

![HTML](https://img.shields.io/badge/HTML-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=flat&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## How it works

```mermaid
flowchart LR
    Y["Name and<br/>roll number"] --> T["Date, time in<br/>and time out"]
    T --> X["Exercises, with sets<br/>and reps, or minutes"]
    X --> C["Check<br/>and save"]
    C --> V["Your visits and<br/>the last 12 weeks"]
    V -- "log another" --> T
```

- A drawn figure performs the exercise you choose. There are 16 movements for 27 exercises.
- The sun rises as you move through the form.
- One visit can hold several exercises. Cardio is counted in minutes.
- The chart shows one sun for each day you trained in the last 12 weeks.
- You can delete a visit, or download them all as a CSV file for a spreadsheet.

## Run it

```bash
git clone https://github.com/Vaishnavikillamsetty/sunshine-gym-tracker.git
```

Open `index.html` in a browser. There is nothing to install.

| File | What it does |
| --- | --- |
| `index.html` | The page |
| `style.css` | Colours, layout and page motion |
| `figure.js` | The animated figure: two poses for each movement, drawn as SVG |
| `app.js` | The form, its checks, saving, the chart and the CSV file |

## Good to know

Visits are saved only in your own browser, with no account and no server. Clearing the browser's data removes them, and another device will not show them. If the device is set to reduce motion, the figure stays still.

## Credits

Made by Team Sunshine (Vaishnavi and team), 2024. Free for personal and educational use. Please give credit if you reuse it.
