const express = require('express');
const taskController = require('../controller/taskController')

const taskRouter = express.Router();


//post- /api/task/createTask
// POST /api/tasks/create
taskRouter.post('/create', taskController.createController);

// GET /api/tasks/  -> list all
taskRouter.get('/', taskController.getAllController);

// GET /api/tasks/:id  -> get one
taskRouter.get('/:id', taskController.getControllerById);

// PUT /api/tasks/:id  -> update
taskRouter.put('/:id', taskController.updateController);

// DELETE /api/tasks/:id  -> delete
taskRouter.delete('/:id', taskController.deleteController);

module.exports = taskRouter;