# AppTrack

## Project Description

AppTrack is a job and internship application tracker designed to help college students, recent graduates, and other job seekers stay organized throughout the application process.

Keeping track of job postings, application information, deadlines, and application statuses can become difficult when applying to multiple positions. AppTrack provides one place where users can add job applications, view their saved opportunities, update application statuses, and keep track of upcoming deadlines through a dashboard.

The goal of AppTrack is to make the job search process easier to manage by keeping important application information organized in one place.

## Features

### Implemented Features
- Add job and internship applications.
- Enter company information, application links, locations, and deadlines.
- Track application statuses, including Saved, Incomplete, Applied, Interviewing, and Accepted.
- View all applications through a dashboard.
- Navigate between the dashboard and a searchable, filterable My Applications page.
- View application status labels and summary counts.
- View upcoming application deadlines.
- Receive color-coded deadline notifications and open applications from a notification.
- Start with an empty tracker; the example application shown in the empty state is not saved or counted.
- Update application statuses from the dashboard or My Applications page.
- Edit application information and delete applications with confirmation.
- Open a compact calendar to navigate months, select dates, and view linked application deadlines.
- Assign each application a consistent color, customize it while editing, and see it across the dashboard and calendar.
- View and edit application details from the dashboard, reminders, or calendar.

### Planned Features
- Add and track job requirements.
- Add application notes.
- Set follow-up dates.
- Organize applications by priority.

## Technology Stack

### Currently Used
- Frontend: React
- Build Tool: Vite
- Styling: CSS
- Containerization: Docker
- Web Server: Nginx
- CI/CD: GitHub Actions
- Cloud Deployment: Google Cloud Platform (GCP) using Cloud Run

### Planned Technologies
- Backend: Node.js and Express
- Database: SQLite
- Container Orchestration: Docker Compose


## Getting Started

### Prerequisites
- Node.js and npm
- Docker Desktop (for running the Docker container)

### Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/barrowsa1/AppTrack---Final-Project.git
   ```

2. Navigate to the frontend folder:
   ```bash
   cd AppTrack---Final-Project/frontend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open the local URL displayed in the terminal, usually `http://localhost:5173`.

### Running with Docker

Run these commands from the repository root. The root-level Dockerfile builds the frontend and serves it with the existing Nginx configuration.

1. Build the Docker image:
   ```bash
   docker build -t apptrack-frontend .
   ```
2. Run the container:
   ```bash
   docker run --name apptrack-frontend-container -d -p 8080:8080 apptrack-frontend
   ```
3. Open `http://localhost:8080` in your browser.

To stop and remove the container:

```bash
docker stop apptrack-frontend-container
docker rm apptrack-frontend-container
```



## Usage

AppTrack provides a dashboard where users can view and organize their job and internship applications.

Users can:
- View all saved applications in the dashboard.
- Add a new job or internship application using the Add Application form.
- Enter the job title, company name, application URL, location, deadline, and application status.
- Update an application's status directly from the dashboard.
- Open My Applications from the sidebar, the dashboard's View all link, or See applications.
- Search applications by job title or company and filter by status.
- View, edit, or delete an application from My Applications.
- View application status counts and upcoming deadlines.
- Check the notification bell for reminders based on saved applications with upcoming deadlines.
- Open the calendar icon in the "Coming up" panel to browse months and view applications due on a selected date.
- Select an application from the calendar, dashboard, or reminder list to view or edit its details and color.

Application information is currently stored in the application's state and will reset when the page is refreshed. Database storage is planned for a future development stage.



## Screenshots

### AppTrack Dashboard
![AppTrack Dashboard](screenshots/apptrack-dashboard.png)

### Add Application Form
![Add Application Form](screenshots/apptrack-add-application.png)

### Updated AppTrack Dashboard
![Updated dashboard with application totals and an upcoming deadline](screenshots/AppTrack%20Dashboard%20Update.png)

### AppTrack Calendar and Application Deadlines.
![AppTrack Calendar and Application Deadlines](screenshots/AppTrack%20calendar%20feature.png)

### Deadline Notification Panel
![Notifications panel showing upcoming application deadlines](screenshots/AppTrack%20bell%20notifcations.png)

### My Applications Page
![Searchable application list with statuses and color identifiers](screenshots/Application%20for%20appTrack%20with%20examples.png)

## AI Integration

ChatGPT and Microsoft Copilot are being used throughout development to help with application planning, code suggestions, troubleshooting, and understanding unfamiliar code.

ChatGPT has helped with reviewing implementation decisions, explaining code, and identifying improvements. Microsoft Copilot has assisted with code development and suggestions.

AI-generated code and suggestions are reviewed and tested before being included in the project.



## Project Status

AppTrack is currently being developed as part of the Modern Tech final project. The project includes a working React/Vite frontend with a dashboard and application management features. The My Applications page supports searching, filtering, editing, and deleting applications. A calendar displays color-coded application deadlines, and deadline notifications help users keep track of upcoming dates.

The frontend is containerized with Docker and Nginx. GitHub Actions runs the frontend tests, ESLint, and production build, then deploys successful changes to Google Cloud Run.

Application information is currently stored in the application's state and will reset when the page is refreshed. Backend functionality, database integration, and persistent storage have not been implemented. Additional planned work will continue toward the final Unit 14 submission.