const express = require('express');
const cors = require('cors');
const taskRouter = require('./routes/task.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/tasks', taskRouter);

module.exports = app;