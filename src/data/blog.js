export const blogs = [
    {
        id: 1,
        title: "React Basics",
        authorId: 1,
        content: `
React is a popular JavaScript library developed by Facebook for building
fast and interactive user interfaces. It allows developers to create
reusable UI components that manage their own state.

One of the core ideas behind React is the Virtual DOM. Instead of updating
the real DOM directly, React creates a virtual representation and updates
only the parts that change. This makes applications faster and more efficient.

JSX is another important concept in React. It allows you to write HTML-like
syntax directly inside JavaScript, making code more readable and expressive.

In this article, we covered:
- What React is and why it is used
- Components and JSX
- Props and state
- Basic project structure

React Basics is the foundation for building modern front-end applications.
`
    },
    {
        id: 2,
        title: "Advanced React",
        authorId: 2,
        content: `
Advanced React focuses on optimizing performance and managing complex state
in large-scale applications.

Hooks such as useEffect, useContext, and useReducer help developers manage
side effects and global state without writing class components. Context API
allows data to be shared across components without prop drilling.

Performance optimization techniques include memoization using React.memo,
useCallback, and useMemo. These techniques help prevent unnecessary re-renders.

Key topics discussed in this blog:
- React Hooks in depth
- Context API for state management
- Performance optimization strategies
- Code splitting and lazy loading

Mastering Advanced React concepts makes you job-ready for real-world projects.
`
    },
    {
        id: 3,
        title: "Node.js Intro",
        authorId: 1,
        content: `
Node.js is a runtime environment that allows JavaScript to run on the server.
It is built on Chrome's V8 engine and is designed for building scalable
network applications.

Node.js uses an event-driven, non-blocking I/O model, making it efficient
and suitable for handling multiple requests simultaneously.

With Node.js, developers can build REST APIs, real-time applications, and
backend services using JavaScript.

Topics covered in this article:
- What Node.js is
- Event loop and non-blocking I/O
- npm and package management
- Creating a simple server

Node.js is widely used in modern web development and pairs well with React.
`
    },
    {
        id: 4,
        title: "Express.js Guide",
        authorId: 2,
        content: `
Express.js is a minimal and flexible Node.js web application framework that
simplifies backend development.

It provides a robust set of features for building RESTful APIs, handling
routing, middleware, and HTTP requests.

Middleware plays a crucial role in Express. It allows developers to execute
code, modify requests, and handle authentication before sending responses.

In this guide, you learned:
- Setting up an Express server
- Routing and controllers
- Middleware usage
- Error handling

Express.js is often used with MongoDB and Node.js to build full-stack
applications efficiently.
`
    }
];
