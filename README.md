🏋️‍♂️ Brogram - Workout Planner App

A simple and visually appealing React.js application that displays a weekly workout plan.
This project was built for learning React fundamentals — including components, props, useState, useEffect, and dynamic rendering — while focusing on clean UI and modular structure.

🚀 Live Demo

👉 https://brogram.netlify.app
 (Example — your actual URL after deployment)

💡 Features

📅 Displays daily workout cards dynamically

🏋️‍♀️ Categorized workout types — Push, Pull, Legs

🔢 Automatically labels Day 01, Day 02, etc.

🎨 Fully responsive grid layout with modern UI

⚙️ Modular React structure for easy scalability

🧠 Project Structure
brogram/
│
├── src/
│   ├── components/
│   │   ├── Grid.jsx         # Displays all workout cards
│   │   ├── Hero.jsx         # Hero banner / intro section
│   │   └── Layout.jsx       # Common layout wrapper
│   │
│   ├── utils/
│   │   └── index.js         # Contains workout data (training plan)
│   │
│   ├── App.jsx              # Main app entry point
│   └── main.jsx             # ReactDOM rendering
│
├── public/
│   └── index.html
│
├── package.json
├── README.md
└── .gitignore

⚙️ Tech Stack

Frontend: React.js (Vite)

Styling: CSS (custom / Tailwind optional)

Icons: Font Awesome

Deployment: Netlify / Vercel

🧩 How It Works

The workout data is imported from utils/index.js as an object.

Grid.jsx dynamically loops through each workout using:

Object.keys(training_plan).map((workout, index) => ...)


The component assigns:

A day number (e.g., Day 01)

A workout type (Push, Pull, Legs) based on index

An icon depending on the workout type

🏗️ Setup and Run Locally
1. Clone the repository
git clone https://github.com/<your-username>/brogram-workout-tracker.git

2. Navigate into the project
cd brogram-workout-tracker

3. Install dependencies
npm install

4. Start the development server
npm run dev


Then open your browser at:

👉 http://localhost:5173/

🌍 Deployment (Netlify)

Run:

npm run build


Drag the generated dist folder to https://app.netlify.com/drop

Done — your live site link will be generated instantly!

📁 .gitignore

Make sure your .gitignore includes:

node_modules
dist
build
.env

🤝 Contributing

Feel free to fork this repository, open issues, and submit pull requests.
If you find a bug or want to suggest an enhancement, raise it under Issues.

💬 Author

Vishnu Chowhan
🔗 GitHub

📧 vishnu@example.com
 (optional)
