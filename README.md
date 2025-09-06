# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

Migrant Health Records App
This project is a front-end application built with React and Vite to manage the health records of migrant workers. It provides different views for health administrators, clinic workers, and the migrants themselves.

Prerequisites
Before you begin, ensure you have the following installed on your machine:

Node.js: This is the runtime environment for JavaScript. You can download it from nodejs.org. Installing Node.js will also automatically install npm.

Git: This is required to clone (download) the repository from GitHub. You can get it from git-scm.com.

How to Run the Project
Follow these steps to get the application running on your local machine.

1. Clone the Repository
First, open your terminal or command prompt and clone the project from GitHub using the following command:

git clone [https://github.com/rishabhv97/migrant-health-app.git](https://github.com/rishabhv97/migrant-health-app.git)

2. Navigate to the Project Directory
Once the download is complete, move into the project folder:

cd migrant-health-app

3. Install All Dependencies
The project uses several libraries (like React, Tailwind CSS, etc.) that are listed in the package.json file. You need to install them. This single command will download and set up everything the project needs.

npm install

This step might take a minute or two to complete.

4. Start the Development Server
After the installation is finished, you can start the application.

npm run dev

5. View the App in Your Browser
The terminal will show you a message indicating that the server is running, along with a local URL. It will typically be:

http://localhost:5173/

Open this URL in your web browser to see and interact with the application.

