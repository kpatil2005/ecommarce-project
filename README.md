# E-commerce Project

A collection of React and TypeScript experiments for learning and building e-commerce applications.

## Projects

| Project | Description | Technology |
| --- | --- | --- |
| [`ecommerce-project`](./ecommerce-project) | Main JavaScript React storefront | React 19, Vite, React Router |
| [`ecommerce-project-ts`](./ecommerce-project-ts) | TypeScript version of the storefront | React 19, TypeScript, Vite |
| [`ecommerce-backend`](./ecommerce-backend/ecommerce-backend) | REST API and authentication backend | Node.js, Express, MongoDB |
| [`chatbot-project`](./chatbot-project) | React chatbot interface | React 19, Vite |
| [`rag-service`](./rag-service) | Product search and conversational assistant API | FastAPI, MongoDB, Groq, Sentence Transformers |
| [`react-basics`](./react-basics) | Beginner React examples and exercises | JavaScript, React |
| [`exercies`](./exercies) | Practice exercises and learning examples | JavaScript |

## Getting Started

### Frontend applications

Choose a frontend project and install its dependencies:

```bash
cd ecommerce-project
npm install
npm run dev
```

For the TypeScript storefront:

```bash
cd ecommerce-project-ts
npm install
npm run dev
```

For the chatbot interface:

```bash
cd chatbot-project
npm install
npm run dev
```

### Backend

```bash
cd ecommerce-backend/ecommerce-backend
npm install
npm run dev
```

Create an environment file as required by the backend configuration. Node.js 22 or newer is recommended.

### RAG service

```bash
cd rag-service
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app:app --reload
```

Set `MONGODB_URI` and configure the Groq client credentials in the environment before starting the service.

## Available Commands

From a Node.js project directory:

- `npm run dev` - Start the development server
- `npm run build` - Create a production build
- `npm run lint` - Run ESLint
- `npm run preview` - Preview the production build

The backend supports:

- `npm run dev` - Start the server with Nodemon
- `npm start` - Start the server

## License

This repository is for learning and experimentation. No license has been specified.
