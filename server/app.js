import express from 'express';

const app = express();
app.use(express.json());

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' });
});

app.get('/api/greeting', (_request, response) => {
  response.json({ message: 'Hello from the Dependency Night Watch API!' });
});

app.get('/api/tasks', (_request, response) => {
  response.json([
    { id: 1, name: 'Review dependency updates', complete: false },
    { id: 2, name: 'Run the test suite', complete: true }
  ]);
});

export default app;
