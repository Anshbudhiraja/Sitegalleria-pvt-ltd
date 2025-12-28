📱 Student Lead Management App (React Native CLI)

A pure React Native CLI mobile application for managing student leads efficiently.
The app allows users to add, view, edit, delete, search, paginate, and directly call student leads, with all data stored locally using AsyncStorage.

This project demonstrates real-world React Native concepts such as navigation, async storage, keyboard handling, pagination, and clean UI structuring.

🚀 Features
🧑‍🎓 Student Lead Management

Add student leads with the following details:

Name

Email

Mobile Number

Father’s Name

Address

City

State

School Name

📋 Lead Listing

Display all student leads using FlatList

Optimized rendering for large datasets

Pagination implemented for better performance

✏️ Edit & 🗑 Delete

Edit any existing student lead on a separate screen

Delete leads with confirmation using Alert

🔍 Search Functionality

Search students instantly using a text input

Filter leads by name or mobile number

📞 Call Feature

Call any student directly

Tapping the Call button opens the device’s dialer with the student’s number

🧭 Navigation

Bottom Tab Navigation for smooth screen switching

Separate screens for:

Add Student

Student List

Edit Student

⌨️ Keyboard Handling

Automatic keyboard focus on the form screen

Implemented using useFocusEffect

Improved user experience for faster data entry

💾 Local Storage

Uses AsyncStorage to store student data locally

Data persists even after app restart

🛠 Tech Stack

React Native CLI

JavaScript

AsyncStorage

React Navigation (Bottom Tabs)

FlatList

StyleSheet

useFocusEffect

Ionicons

Linking API (for call feature)

📂 Project Structure (Simplified)
src/
│── screens/
│   ├── StudentDisplay.jsx
│   ├── StudentForm.jsx
│
│── component/
│   └── BottomTabs.jsx
│
│── utils/
│   └── asyncStorage.jsx
│   └── statesAndCities.jsx
│
│── App.js

⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/Anshbudhiraja/Sitegalleria-pvt-ltd.git
cd Sitegalleria-pvt-ltd

2️⃣ Install Dependencies
npm install

or

yarn install

3️⃣ Run on Android
npx react-native run-android

4️⃣ Generate APK (Optional)
cd android
./gradlew assembleRelease


The APK will be available at:

android/app/build/outputs/apk/release/

📱 Screens Overview

Add Student Screen

Form with auto keyboard focus

Input validation

Student List Screen

FlatList with pagination

Search bar

Call, Edit, Delete actions

Edit Student Screen

Pre-filled form for updating details


👨‍💻 Author

Ansh Budhiraja
React Native & Software Developer