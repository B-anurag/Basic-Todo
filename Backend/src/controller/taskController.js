const todoModel = require('../models/todo.model')

const createController = async (req, res) => {
    try {
        const { title, completed } = req.body

        if (!title || typeof title !== 'string') {
            return res.status(400).json({ message: 'Title is required and must be a string' })
        }

        const todo = await todoModel.create({ title, completed })
        return res.status(201).json(todo)
    } catch (err) {
        console.error('createController error:', err)
        return res.status(500).json({ message: 'Server error', error: err.message })
    }
}

const getAllController = async (req, res) => {
    try {
        const todos = await todoModel.find().sort({ createdAt: -1 })
        return res.status(200).json(todos)
    } catch (err) {
        console.error('getAllController error:', err)
        return res.status(500).json({ message: 'Server error', error: err.message })
    }
}

const getControllerById = async (req, res) => {
    try {
        const { id } = req.params
        const todo = await todoModel.findById(id)
        if (!todo) return res.status(404).json({ message: 'Todo not found' })
        return res.status(200).json(todo)
    } catch (err) {
        console.error('getControllerById error:', err)
        return res.status(500).json({ message: 'Server error', error: err.message })
    }
}

const updateController = async (req, res) => {
    try {
        const { id } = req.params
        const updates = req.body
        const updated = await todoModel.findByIdAndUpdate(id, updates, { new: true, runValidators: true })
        if (!updated) return res.status(404).json({ message: 'Todo not found' })
        return res.status(200).json(updated)
    } catch (err) {
        console.error('updateController error:', err)
        return res.status(500).json({ message: 'Server error', error: err.message })
    }
}

const deleteController = async (req, res) => {
    try {
        const { id } = req.params
        const deleted = await todoModel.findByIdAndDelete(id)
        if (!deleted) return res.status(404).json({ message: 'Todo not found' })
        return res.status(200).json({ message: 'Todo deleted' })
    } catch (err) {
        console.error('deleteController error:', err)
        return res.status(500).json({ message: 'Server error', error: err.message })
    }
}

module.exports = {
    createController,
    getAllController,
    getControllerById,
    updateController,
    deleteController,
}