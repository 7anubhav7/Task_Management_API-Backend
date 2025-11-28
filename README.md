# Task Management API

A RESTful backend API for managing employees and tasks within a company. Built with Node.js, Express, and SQLite.

## 🚀 Features

- **Employee Management**: Create and list employees
- **Task Management**: Full CRUD operations for tasks
- **Task-Employee Relationships**: Assign tasks to employees
- **Filtering**: Filter tasks by status or assigned employee
- **RESTful Design**: Clean, logical API endpoints
- **Input Validation**: Comprehensive request validation
- **Error Handling**: Proper HTTP status codes and error messages
- **Logging**: HTTP request logging with Morgan
- **Testing**: Complete test suite with Jest and Supertest

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: SQLite3
- **Testing**: Jest + Supertest
- **Logging**: Morgan
- **Validation**: Custom input validation

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm

## ⚡ Quick Start

### 1. Clone and Install

```bash
git clone <repository-url>
cd task-management-api
npm install
```

### 2\. Environment Setup

Create a .env file in the root directory:

env

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`  PORT=3000  NODE_ENV=development  DB_PATH=./database.sqlite  `

### 3\. Run the Application

bash

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`  # Development mode (auto-restart on changes)  npm run dev  # Production mode  npm start  # Run tests  npm test  `

### 4\. Verify Setup

bash

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`  curl http://localhost:3000/health  `

Response:

json

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`  {"status":"OK","message":"Task Management API is running"}  `

## 📚 API Endpoints

### Employees

Method Endpoint DescriptionGET /employees Get all employees

POST /employees Create a new employee

GET /employees/:id Get specific employee

### Tasks

Method Endpoint Description

GET /tasks Get all tasks (with filtering)

POST /tasks Create a new task

GET /tasks/:id Get specific task

PUT /tasks/:id Update a task

DELETE /tasks/:id Delete a task

## 🔍 Usage Examples

### Create an Employee

bash

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`  curl -X POST http://localhost:3000/employees \    -H "Content-Type: application/json" \    -d '{      "name": "John Doe",      "role": "Software Developer",      "email": "john.doe@company.com"    }'  `

### Create a Task

bash

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`  curl -X POST http://localhost:3000/tasks \    -H "Content-Type: application/json" \    -d '{      "title": "Build API Documentation",      "description": "Create comprehensive API docs",      "status": "In Progress",      "employeeId": "employee-uuid-here"    }'  `

### Filter Tasks

bash

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`  # Filter by status  curl "http://localhost:3000/tasks?status=In Progress"  # Filter by employee  curl "http://localhost:3000/tasks?employeeId=uuid-here"  # Combined filter  curl "http://localhost:3000/tasks?status=Completed&employeeId=uuid-here"  `

## 🗃️ Data Models

### Employee

javascript

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`  {    id: "UUID string",    name: "String (required)",    role: "String (required)",    email: "String (required, unique)",    created_at: "ISO timestamp"  }  `

### Task

javascript

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`  {    id: "UUID string",    title: "String (required)",    description: "String",    status: "String (Pending|In Progress|Completed|On Hold)",    employee_id: "UUID (foreign key)",    created_at: "ISO timestamp",    updated_at: "ISO timestamp"  }  `

## 🧪 Testing

Run the test suite:

bash

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`  npm test  `

Test coverage includes:

- Employee creation and listing
- Task CRUD operations
- Input validation
- Error handling
- Filtering functionality

## 📁 Project Structure

text

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`  task-management-api/  ├── config/  │   └── database.js          # Database configuration  ├── models/  │   ├── Employee.js          # Employee data model  │   └── Task.js              # Task data model  ├── routes/  │   ├── employees.js         # Employee routes  │   └── tasks.js             # Task routes  ├── tests/  │   └── api.test.js          # API test suite  ├── server.js                # Main application file  ├── package.json             # Dependencies and scripts  ├── .env                     # Environment variables  └── README.md               # This file  `

## 🔒 Validation Rules

### Employee Creation

- name: Required, string
- role: Required, string
- email: Required, valid email format, unique

### Task Creation

- title: Required, string
- description: Optional, string
- status: Must be one of: Pending, In Progress, Completed, On Hold
- employeeId: Optional, must be valid employee UUID

## 🐛 Error Handling

The API returns appropriate HTTP status codes:

- 200: Success
- 201: Created successfully
- 400: Bad request (validation errors)
- 404: Resource not found
- 409: Conflict (duplicate email)
- 500: Internal server error

## 🚧 Development

### Adding New Features

1.  Create model in models/
2.  Add routes in routes/
3.  Update tests in tests/
4.  Update documentation

### Database Schema

The SQLite database is automatically initialized with:

- Employees table
- Tasks table with foreign key relationship
- Proper indexes for performance

## 🤝 Contributing

1.  Fork the repository
2.  Create a feature branch
3.  Make your changes
4.  Add tests
5.  Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🆘 Support

For issues and questions:

1.  Check the API documentation
2.  Review the test cases
3.  Create an issue in the repository
