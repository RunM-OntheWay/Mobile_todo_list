# My To-Do List

A simple personal to-do list web app built with HTML, CSS, and JavaScript.

The app lets you add, edit, complete, filter, and delete tasks. It also saves tasks in the browser with `localStorage`, so your list stays available after refreshing the page.

## Features

- Add new tasks
- Mark tasks as completed
- Edit existing tasks
- Delete tasks
- Filter all, active, and completed tasks
- Clear completed tasks
- Save tasks in the browser
- Install on iPhone as a simple personal app
- Basic offline support with a service worker

## Project Files

- `index.html` - The main page structure
- `style.css` - The app design and responsive layout
- `script.js` - The todo list logic
- `manifest.json` - App install settings for mobile devices
- `sw.js` - Offline caching setup
- `icons/` - App icons for home screen installation

## Run Locally

Open `index.html` in a web browser.

For the best PWA testing experience, use a local server instead of opening the file directly.

## Host With GitHub Pages
https://github.com/Runqing-Mao-97/Mobile_todo_list/.

## Install On iPhone

1. Open the hosted website in browser.
2. Tap the Share button.
3. Tap Add to Home Screen.
4. Tap Add.

The todo list will appear on your iPhone Home Screen like a personal app.

## Notes

Tasks are saved only in the browser or device where you use the app. If you open the app on another phone or computer, it will have its own separate task list.
