# 📱 iOS-Style Calculator

A sleek, fully functional calculator built with vanilla JavaScript, HTML, and CSS, mimicking the design and core functionality of the standard iPhone calculator app. This project demonstrates core frontend development skills, including DOM manipulation, state management, and robust event handling.

---

## ✨ Features

* **iOS-Inspired Design:** Clean, circular button layout with the classic dark theme and orange/gray color scheme.
* **Full Keyboard Support:** Use your keyboard's number pad and operators for quick calculations (`Enter` for `=`, `Backspace` for `C`/`AC`).
* **Advanced Controls:** Includes `AC/C` (All Clear/Clear Entry) toggle, Sign Toggle (`±`), and Percentage (`%`) functions.
* **Active Operator State:** The selected operator (e.g., `+`, `−`) highlights in white to indicate the active state, just like the real app.
* **Precision Handling:** Includes a mechanism in JavaScript to mitigate floating-point errors common in binary arithmetic.

---

## 🛠️ Technologies Used

* **HTML5:** Structure and button layout.
* **CSS3:** Utilizes **CSS Grid** for the button arrangement and custom styling for the iOS look.
* **JavaScript (ES6):** Core logic, state management, and event handling.

---

## 🚀 How to Run Locally

1.  **Clone the Repository:**
    ```bash
    git clone [https://github.com/YOUR_USERNAME/mini-calculator.git](https://github.com/YOUR_USERNAME/mini-calculator.git)
    ```
2.  **Navigate to the Project:**
    ```bash
    cd mini-calculator
    ```
3.  **Open the File:**
    Simply open the `index.html` file in your web browser. There are no server dependencies!

---

## ⌨️ Keyboard Mappings

| Key | Action |
| :--- | :--- |
| `0-9` | Input digits |
| `.` | Decimal point |
| `+`, `-`, `*`, `/` | Operators |
| `Enter` or `=` | Calculate result |
| `Backspace` or `c` | Clear Entry (`C`) or All Clear (`AC`) |
| `%` | Percentage |

---

## 🧑‍💻 Next Steps & Potential Improvements

* Implement the **"M+"** (Memory Plus) and **"MR"** (Memory Recall) functions.
* Add history/log display above the main screen.
* Introduce dark/light mode switching.
