# Amresh Analytics – Student Performance Intelligence Platform

An automated student performance analytics platform that transforms student records into meaningful insights through interactive dashboards, AI-powered summaries, and workflow automation.

🔗 **Live Dashboard:** https://amresh-analytics.netlify.app/

---

## 📌 Project Overview

**Amresh Analytics** is a Student Performance Intelligence Platform designed to simplify student data analysis and reporting.

The platform uses Google Sheets as its data source, n8n for workflow automation, Groq API for AI-generated insights, and a web-based dashboard for interactive data visualization.

It processes approximately 9,000 student records and presents key performance indicators, subject-wise analysis, grade distribution, and individual student information.

## 🎯 Key Features

- **Interactive Dashboard:** View student performance through a web-based dashboard.
- **KPI Analysis:** Monitor key performance indicators such as total students, average performance, pass count, and at-risk students.
- **Subject-wise Analysis:** Analyze performance across Mathematics, Physics, and Chemistry.
- **Grade Distribution:** Visualize student grade distribution.
- **Student Search:** Search student records by name or roll number.
- **AI-Powered Insights:** Generate analytical summaries using the Groq API.
- **Automated Email Reports:** Send automated reports through Gmail.
- **Email-Based Dashboard Access:** Request dashboard access through an email-based authentication workflow.
- **Session Validation:** Validate dashboard access sessions before providing student data.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Data Visualization | Chart.js |
| Automation | n8n Cloud |
| Data Source | Google Sheets |
| AI Integration | Groq API |
| Email Automation | Gmail |
| Hosting | Netlify |
| Version Control | Git & GitHub |

## 🏗️ System Architecture

```text
             Google Sheets
           Student Records
                  |
                  v
             n8n Cloud
          Workflow Automation
                  |
        +---------+----------+
        |         |          |
        v         v          v
    Analytics   Email      Web App
    Workflow    Workflow   Workflow
        |         |          |
        v         v          v
      Groq API  Gmail    Access Validation
        |                    |
        v                    v
   AI Insights          Student Data API
        |                    |
        v                    v
   Email Report       Web Dashboard
                             |
                             v
                       Chart.js
```

## ⚙️ n8n Automation Workflows

The project consists of three independent automation workflows.

### 1. Student Performance Analytics Automation

**Purpose:** Automate student performance analysis and reporting.

Main operations:
- Retrieve student data from Google Sheets.
- Process and analyze student records.
- Generate AI-powered analytical summaries using Groq API.
- Generate performance charts.
- Send automated reports through Gmail.

**Screenshot:**

![Analytics Automation Workflow](screenshots/n8n-analytics-workflow.png)

### 2. Student Dashboard Email Request Auto-Reply

**Purpose:** Automate email-based student dashboard requests.

Main operations:
- Monitor incoming emails.
- Verify sender authorization.
- Retrieve and process student data.
- Generate an analytical response.
- Send an automated email reply.
- Maintain request logs.

**Screenshot:**

![Email Auto Reply Workflow](screenshots/n8n-email-workflow.png)

### 3. Student Dashboard Web App

**Purpose:** Provide secure, email-based access to the student analytics dashboard.

Main operations:
- Receive dashboard access requests.
- Validate authorized email addresses.
- Generate access sessions.
- Validate session status and expiration.
- Retrieve student records from Google Sheets.
- Deliver data to the frontend dashboard.

**Screenshot:**

![Web App Workflow](screenshots/n8n-webapp-workflow.png)

## 📊 Dashboard Preview

### Dashboard Overview

![Dashboard Overview](screenshots/dashboard-overview.png)

### Analytics and Visualizations

![Analytics Charts](screenshots/analytics-charts.png)

### Automated Email Report

![Automated Email Report](screenshots/automated-email.png)

## 🚀 Live Project

Explore the deployed application:

**https://amresh-analytics.netlify.app/**

## 💡 What I Learned

While developing this project, I gained practical experience in:

- Building interactive dashboards using HTML, CSS, and JavaScript.
- Processing and analyzing structured student data.
- Integrating Google Sheets with n8n workflows.
- Implementing AI-powered insights using an API.
- Automating email communication using Gmail.
- Working with webhooks and API-based communication.
- Managing access sessions and authorization.
- Deploying a frontend application using Netlify.
- Connecting multiple services into an integrated analytics system.

## 🔐 Security and Privacy

- No private API keys or credentials are included in this repository.
- No original private student dataset is shared.
- Sensitive workflow configuration and authentication information must be configured separately.
- Access to the dashboard is controlled through an authorized sender mechanism.

## 📁 Repository Structure

```text
amresh-analytics/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
├── screenshots/
│   ├── dashboard-overview.png
│   ├── analytics-charts.png
│   ├── n8n-analytics-workflow.png
│   ├── n8n-email-workflow.png
│   ├── n8n-webapp-workflow.png
│   └── automated-email.png
│
└── workflows/
    ├── analytics-automation.json
    ├── email-auto-reply.json
    └── web-app.json
```

## 👨‍💻 Developer

**Amresh Kumar Yadav**

B.Tech – Information Technology

Interested in Data Analytics, Business Intelligence, SQL, Python, and Workflow Automation.

- GitHub: https://github.com/amreshy9580
- Live Project: https://amresh-analytics.netlify.app/

---

⭐ If you find this project interesting, feel free to explore the repository and share your feedback.

**Built with a focus on Data Analytics, Automation, and Practical Problem Solving.**
