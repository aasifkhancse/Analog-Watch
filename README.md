
# ⌚ Analog Watch | HTML, CSS & JavaScript

A responsive real-time Analog Watch built using HTML, CSS, and JavaScript. This project features dynamically rotating hour, minute, and second hands, a classic clock face, 3D border shadow effects, and a mobile-friendly design.

---

## 📌 Overview

The Analog Watch is a web-based clock application that displays the current system time using a traditional analog clock interface.

It uses JavaScript to retrieve real-time system time and calculate the rotation angles of the hour, minute, and second hands.

The clock is designed with CSS styling, responsive layouts, circular borders, and 3D shadow effects to provide a clean and modern appearance across different screen sizes.

---

## 🚀 Features

- ⏰ **Real-Time Clock:** Displays the current system time.
- 🕒 **Hour Hand:** Dynamically rotates according to the current hour.
- ⏱️ **Minute Hand:** Updates according to the current minutes.
- ⏲️ **Second Hand:** Moves continuously with millisecond-based precision.
- 🔢 **Clock Numbers:** Displays all 12 numbers in the correct positions.
- 🎨 **Modern Design:** Classic analog watch appearance.
- 💎 **3D Border Shadow:** Includes outer glow and inner shadow effects.
- 📱 **Responsive Design:** Supports mobile, tablet, and desktop screens.
- ⚡ **Dynamic Updates:** Automatically updates clock hands using JavaScript.
- 🌐 **Browser-Based:** Runs directly in a web browser without installation.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Clock structure and elements |
| CSS3 | Styling, layout, and visual effects |
| JavaScript | Real-time clock functionality |
| CSS Flexbox | Clock alignment |
| CSS Variables | Dynamic number positioning |
| CSS Transform | Clock hand rotation |
| CSS Media Queries | Responsive design |
| JavaScript Date Object | Current system time |

---

## 📂 Project Structure

```text
Analog-Watch/
│
├── index.html
├── style.css
├── script.js
├── LICENSE
└── README.md
```

### 📄 File Description

| File | Description |
|---|---|
| index.html | Contains the HTML structure of the analog watch |
| style.css | Handles styling, responsive design, and 3D shadow effects |
| script.js | Controls real-time clock functionality and hand rotation |
| LICENSE | MIT License information |
| README.md | Project documentation |

---

## ⚙️ Installation and Setup

### 📋 Prerequisites

Make sure you have the following:

- A modern web browser (Chrome, Firefox, Edge, etc.).
- Visual Studio Code or another code editor.
- Git (optional).

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/aasifkhancse/Analog-Watch.git
```

### 2️⃣ Navigate to the Project Directory

```bash
cd Analog-Watch
```

### 3️⃣ Open the Project

Open the project folder in Visual Studio Code.

### 4️⃣ Run the Application

Open `index.html` directly in your web browser.

You can also use the Live Server extension in Visual Studio Code.

---

## ⏰ Clock Working Logic

The application uses JavaScript's `Date()` object to retrieve the current system time.

It calculates the rotation angles for all three clock hands.

### 🧮 Rotation Calculations

```javascript
const now = new Date();

const hours = now.getHours() % 12;
const minutes = now.getMinutes();
const seconds = now.getSeconds();
const milliseconds = now.getMilliseconds();

const secondAngle = seconds * 6 + milliseconds * 0.006;
const minuteAngle = minutes * 6 + seconds * 0.1;
const hourAngle = hours * 30 + minutes * 0.5;
```

### 📐 Mathematical Formulas

| Clock Hand | Rotation Formula |
|---|---|
| Second Hand | Seconds × 6 + Milliseconds × 0.006 |
| Minute Hand | Minutes × 6 + Seconds × 0.1 |
| Hour Hand | Hours × 30 + Minutes × 0.5 |

**Explanation:**

- A complete clock rotation is 360 degrees.
- The clock has 60 seconds and 60 minutes.
- Each second or minute represents 6 degrees.
- Each hour represents 30 degrees.
- The hour and minute hands move smoothly according to the current time.

---

## 🔄 Application Workflow

```text
          Application Start
                  |
                  v
             Load HTML
                  |
                  v
             Apply CSS
                  |
                  v
         Initialize JavaScript
                  |
                  v
          Get Current Time
                  |
                  v
       Calculate Rotation Angles
                  |
          +-------+-------+
          |       |       |
          v       v       v
        Hour    Minute  Second
        Hand     Hand    Hand
          |       |       |
          +-------+-------+
                  |
                  v
         Update Clock Hands
                  |
                  v
          Repeat Every Second
```

---

## 🎨 Design and Styling

The project uses modern CSS properties to create a realistic analog watch interface.

### ✨ Visual Features

- Circular clock design using `border-radius`.
- Golden outer border.
- Responsive sizing using `clamp()` and `min()`.
- 3D shadow effects using `box-shadow`.
- Clock number positioning using CSS variables.
- Rotation effects using `transform`.
- Smooth and centered clock hands.
- Responsive layouts using media queries.

### 💎 3D Shadow Effects

```css
box-shadow:
    0 0 10px #fff,
    0 0 20px #d4af37,
    0 0 40px rgba(212, 175, 55, 0.5),
    inset 0 0 15px #777,
    inset 0 0 25px #999;
```

---

## 📱 Responsive Design

The analog watch is designed to adapt to different screen sizes.

| Device | Responsive Design |
|---|---|
| Mobile | 90vw width on small screens |
| Tablet | 65vw width |
| Desktop | 400px maximum width |

The project uses CSS media queries to maintain proper clock proportions and readability.

---

## 🎯 Learning Objectives

This project helps develop practical knowledge of:

- HTML5 structure and elements.
- CSS3 styling and positioning.
- JavaScript functions.
- JavaScript Date Object.
- DOM manipulation.
- CSS Flexbox.
- CSS transforms and rotations.
- CSS variables.
- Responsive web design.
- Media queries.
- Real-time UI updates.
- Mathematical calculations using JavaScript.

---

## 🔮 Future Enhancements

The project can be extended with additional features:

- Add digital time display.
- Add dark and light themes.
- Add multiple watch designs.
- Add different color themes.
- Add alarm functionality.
- Add stopwatch functionality.
- Add countdown timer.
- Add sound effects.
- Add customizable clock backgrounds.
- Add time zone selection.

---

## 📜 License

This project is distributed under the MIT License.

See the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Aasif Khan**

- GitHub Profile: [@aasifkhancse](https://github.com/aasifkhancse)
- Project Repository: [Analog-Watch](https://github.com/aasifkhancse/Analog-Watch)

---

## ⭐ Support

If you find this project useful, consider giving the repository a ⭐ star on GitHub. Your support is appreciated!

---

## 🔗 Repository Link

[https://github.com/aasifkhancse/Analog-Watch](https://github.com/aasifkhancse/Analog-Watch)
