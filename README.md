# Email API Service

A RESTful Email Sending API built using Java and Spring Boot that supports sending plain text emails, HTML emails, emails with attachments, and reading inbox messages.

---

# 🚀 Features

* Send Plain Text Emails
* Send HTML Emails
* Send Emails with File Attachments
* Send Emails to Multiple Recipients
* Read Inbox Messages
* REST API Endpoints
* Layered Architecture
* JSON Request Handling
* CORS Enabled for Frontend Integration
* React Frontend Integration

---

# 🛠️ Tech Stack

## Backend

* Java
* Spring Boot
* Spring MVC
* JavaMailSender API
* Maven

## Frontend

* React.js
* Vite
* JavaScript
* CSS

## Tools

* Postman
* Eclipse / IntelliJ IDEA
* Git & GitHub

---

# 📂 Project Structure

```bash
src/main/java/com/email
│
├── controller      # REST Controllers
├── service         # Service Interfaces
├── service/imple   # Service Implementations
├── helper          # Helper & Response Classes
│
├── EmailapiApplication.java

emailsender_front/
│
├── src             # React frontend
├── public
```

---

# 🔥 API Functionalities

## 📧 Send Simple Email

```http
POST /api/v1/email/send
```

---

## 📧 Send HTML Email

Supports sending rich HTML formatted emails.

---

## 📎 Send Email with Attachments

Supports file attachment uploads while sending emails.

---

## 👥 Send Email to Multiple Users

Supports sending emails to multiple recipients.

---

## 📥 Read Inbox Messages

Fetch inbox emails using JavaMail API.

---

# ⚙️ Configuration

Configure `application.properties`:

```properties
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=YOUR_EMAIL
spring.mail.password=YOUR_APP_PASSWORD
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
```

---

# ▶️ Run Application

## Backend

```bash
mvn spring-boot:run
```

Backend runs on:

```bash
http://localhost:8080
```

---

## Frontend

```bash
cd emailsender_front
npm install
npm run dev
```

---

# 📚 Concepts Used

* REST APIs
* Spring Boot
* Dependency Injection
* JavaMailSender
* MIME Messages
* Multipart File Upload
* SMTP Configuration
* Exception Handling
* React Frontend Integration
* CORS Configuration

---

# 🎯 Future Improvements

* JWT Authentication
* Email Scheduling
* Template Engine Integration
* Email Queue using Kafka/RabbitMQ
* Docker Deployment
* Rate Limiting
* Cloud Deployment
* Email Tracking
* Async Processing

---

# 💡 Learning Outcomes

This project helped in understanding:

* Email Sending Workflow
* SMTP Configuration
* JavaMailSender API
* File Upload Handling
* REST API Development
* Frontend & Backend Integration
* MIME Message Handling

---

# 👨‍💻 Author

## Mahendra Patil

* GitHub: [https://github.com/mahendra90999](https://github.com/mahendra90999)

---

# ⭐ Support

If you like this project, give it a ⭐ on GitHub.
