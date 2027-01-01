# Sunshine Gym Tracker

A simple web page for writing down one gym visit: who came, when, and what they trained.

![HTML](https://img.shields.io/badge/HTML-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=flat&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

**Live demo:** not hosted yet. It is one HTML file, so you can open it directly.

## How it works

```mermaid
flowchart LR
    W["Welcome"] --> L["Name and<br/>roll number"]
    L --> A["Date, time in<br/>and time out"]
    A --> X["Exercise,<br/>sets and reps"]
    X --> S["Summary"]
    S --> T["Thank you"]
    T -- "start again" --> W
```

Each step checks that every field is filled in before moving on.

## Run it

```bash
git clone https://github.com/Vaishnavikillamsetty/sunshine-gym-tracker.git
```

Open `Sunshine-Gym-Tracker/gym.html` in a browser. There is nothing to install.

## Current limits

Entries are not saved. They disappear when the page is closed or restarted, and the login step only asks for a name and roll number.

## Ideas for later

Saved history, progress charts and a better layout for phones.

## Credits

Made by Team Sunshine (Vaishnavi and team), 2024. Free for personal and educational use. Please give credit if you reuse it.
