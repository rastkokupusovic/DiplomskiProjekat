
# 📚 BookReads – Social Network for Book Enthusiasts

## Overview

BookReads is a full-stack social networking web application designed for book enthusiasts to discover books, share opinions, write reviews, and connect with other readers.

The application combines social networking features with a graph-based database architecture to manage relationships between users, books, and their interactions.

Developed as part of my bachelor's thesis at the Faculty of Technical Sciences, University of Novi Sad.

## Tech Stack

- **Frontend:** Angular, TypeScript, HTML, CSS
- **Backend:** Python, FastAPI, REST API
- **Database:** Neo4j
- **Object Storage:** MinIO
- **Deployment:** Docker, Docker Compose

## Features

### User Management
- User registration and authentication
- User profile customization
- Profile picture and biography management
- Password change and account deactivation
- Searching for other users

### Social Networking
- Creating, editing, and deleting posts
- Uploading images to posts
- Liking and commenting on posts
- Following and unfollowing users
- Personalized home feed
- User recommendations based on mutual connections
- User notifications

### Book Discovery and Reviews
- Browsing available books
- Searching and filtering books
- Viewing detailed book information
- Writing book reviews
- Viewing reviews from other users

### Administration and Moderation
- Reporting inappropriate content
- Managing reported content
- Administrator dashboard
- Content moderation

## Screenshots

### Home Feed

![Home Feed](screenshots/home.png)

### Book Discovery

![Book Discovery](screenshots/books.png)

### Book Details and Reviews

![Book Details](screenshots/book-details.png)

### User Profile

![User Profile](screenshots/user-profile.png)

## System Architecture

BookReads follows a client-server architecture, with Angular on the frontend and FastAPI on the backend, communicating through a REST API.

Neo4j is used to model relationships between users, books, posts, comments, and reviews. MinIO provides dedicated object storage for uploaded images.

The application is containerized using Docker and Docker Compose, allowing all services to run together in a consistent and isolated environment.