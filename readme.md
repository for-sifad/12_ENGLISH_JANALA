# 🌐 English Janala

**English Janala** is a responsive English vocabulary learning web application designed to make learning English words easier and more interactive for Bengali speakers.

Users can explore vocabulary lessons, learn word meanings and pronunciations, view example sentences, discover synonyms, and listen to English word pronunciations.

🔗 **Live Website:** [English Janala](https://for-sifad.github.io/12_ENGLISH_JANALA/)

📂 **GitHub Repository:** [12_ENGLISH_JANALA](https://github.com/for-sifad/12_ENGLISH_JANALA)

---

## ✨ Features

- **Interactive Vocabulary Lessons:** Explore vocabulary through dynamically generated lesson buttons.
- **Dynamic Word Cards:** Display English words, Bengali meanings, and pronunciations.
- **Word Details Modal:** View detailed information about each vocabulary word.
- **Pronunciation Support:** Listen to English word pronunciations using the Web Speech API.
- **Example Sentences:** Understand how vocabulary words are used in real sentences.
- **Synonyms:** Discover related words to expand your vocabulary.
- **Vocabulary API Integration:** Fetch lessons, words, and word details dynamically.
- **Responsive Navigation:** Mobile-friendly navigation menu with toggle functionality.
- **FAQ Section:** Find answers to frequently asked questions.
- **Loading Spinner:** Display a loading indicator while fetching vocabulary data.
- **Responsive Design:** Optimized for mobile, tablet, and desktop screens.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| Tailwind CSS v4 | Styling and responsive layouts |
| DaisyUI 5 | UI components |
| JavaScript (ES6+) | Application logic and DOM manipulation |
| Font Awesome 7 | Icons |
| Google Fonts | Poppins and Hind Siliguri |
| Fetch API | Fetching vocabulary data |
| Web Speech API | Word pronunciation |
| Programming Hero API | Vocabulary and lesson data |

## 🔌 API Integration

This project uses the Programming Hero Open API to retrieve vocabulary data.

**Available API endpoints:**

| Endpoint | Description |
|---|---|
| `/api/levels/all` | Retrieve all available lessons |
| `/api/level/{id}` | Retrieve vocabulary for a specific lesson |
| `/api/word/{id}` | Retrieve detailed information about a word |
| `/api/words/all` | Retrieve all vocabulary words |

**API Base URL:**
`https://openapi.programming-hero.com/api`

## 📂 Project Structure

```text
12_ENGLISH_JANALA/
│
├── assets/
│   ├── favicon.png
│   ├── logo.png
│   ├── hero-student.png
│   └── alert-error.png
│
├── js/
│   └── script.js
│
├── styles/
│   └── style.css
│
├── index.html
│
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone https://github.com/for-sifad/12_ENGLISH_JANALA.git
```

**2. Navigate to the project directory**

```bash
cd 12_ENGLISH_JANALA
```

**3. Open the project**

Open `index.html` in your browser or use the Live Server extension in VS Code.

No additional package installation or build process is required. The project uses CDN-based libraries.

## 📱 Responsive Design

English Janala is designed to provide a consistent learning experience across different screen sizes.

- Mobile devices
- Tablets
- Desktop computers

## 🔮 Future Improvements

- Implement functional vocabulary search and filtering.
- Add user authentication and personalized accounts.
- Introduce vocabulary bookmarking and saved words.
- Add learning progress tracking.
- Implement daily vocabulary challenges.
- Add quizzes and interactive practice exercises.

## 👨‍💻 Author

**Sifad**

- GitHub: [@for-sifad](https://github.com/for-sifad)

---

⭐ If you find this project useful, consider giving it a star on GitHub!

**Made with ❤️ for English learners.**