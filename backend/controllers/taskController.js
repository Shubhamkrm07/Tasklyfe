const Task = require('../models/Task');
const Workspace = require('../models/Workspace'); 


exports.getGlobalTasks = async (req, res) => {
  try {
    
    const userWorkspaces = await Workspace.find({ 'members.user': req.user.id });
    const workspaceIds = userWorkspaces.map(ws => ws._id);

    
    const tasks = await Task.find({ 
      workspaceId: { $in: workspaceIds },
      status: { $ne: 'done' },
      assignee: req.user.id 
    }).sort({ dueDate: 1 }).limit(10); 

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Global Fetch Error: " + error.message });
  }
};


exports.getTasks = async (req, res) => {
  try {
    const { workspaceId } = req.params;
    const tasks = await Task.find({ workspaceId }).sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Server Error: " + error.message });
  }
};


exports.createTask = async (req, res) => {
  try {
    const { title, description, status, priority, dueDate, subTasks, workspaceId, assignee } = req.body;
    
    const newTask = new Task({
      title,
      description: description || '',
      status: status || 'todo',
      priority: priority || 'medium',
      dueDate,
      subTasks: subTasks || [], 
      workspaceId,
      assignee: assignee || null 
    });

    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (error) {
    res.status(500).json({ message: "Error creating task: " + error.message });
  }
};


exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    
    
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: "Error updating task: " + error.message });
  }
};


exports.updateTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: "Error updating task status: " + error.message });
  }
};


exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting task: " + error.message });
  }
};