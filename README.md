# CAMPUSLY — LEO College Event Management Platform

CAMPUSLY is a centralized college event management platform developed for LEO College. It simplifies the process of creating, organizing, approving, and participating in college events through a single digital platform.

The platform provides separate dashboards for Students, Teachers, and the Principal, with role-based access and features.

## Features

### Student
- Explore upcoming and completed college events.
- Register for college events.
- Submit new event proposals.
- Track proposal approval status.
- Explore college clubs.
- View announcements and notices.
- Manage event registrations.

### Teacher
- Review student event proposals.
- Approve or reject event proposals.
- Create and manage events.
- Monitor event registrations.
- Publish announcements.
- Supervise college activities.

### Principal
- Publish official college events.
- Manage all college events.
- Monitor student proposals.
- View event management statistics.
- Publish official announcements.
- Oversee college event activities.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- LocalStorage
- SessionStorage

## Project Structure

```text
CAMPUSLY/
│
├── index.html
├── style.css
├── script.js
│
├── assets/
│   └── images/
│
└── README.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project

Open the CAMPUSLY folder in Visual Studio Code.

### 3. Run the Application

- Open `index.html`.
- Right-click and select **Open with Live Server**.
- The application will open in your browser.

## Demo User Roles

The application supports three demo roles:

- Student
- Teacher
- Principal

Use the role selection available on the login page to explore the different dashboards and permissions.

## Data Storage

This frontend prototype uses browser LocalStorage to save application data and SessionStorage to manage demo login sessions.

Data is stored locally in the browser and is not synchronized between different users or devices.

## Future Enhancements

- Backend integration using Java Spring Boot or Node.js.
- MySQL or MongoDB database integration.
- Secure authentication and authorization.
- Real-time notifications.
- Email notifications for event updates.
- Centralized college event analytics.

## Project Purpose

CAMPUSLY aims to improve communication and coordination between students, teachers, and college administration by providing a centralized platform for managing campus events.

---

**Developed as part of the ApexPlanet Web Development Internship.**

**Institution:** LEO College

**Project:** CAMPUSLY — College Event Management Platform