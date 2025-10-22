import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { taskService, customerService } from '../services/api';

const TasksList = () => {
  const [tasks, setTasks] = useState([]);
  const [customers, setCustomers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const [tasksResponse, customersResponse] = await Promise.all([
        taskService.getAllTasks(),
        customerService.getAllCustomers()
      ]);
      
      setTasks(tasksResponse.data);
      
      // Create a map of customers for easy lookup
      const customersMap = {};
      customersResponse.data.forEach(customer => {
        customersMap[customer.id] = customer;
      });
      setCustomers(customersMap);
      
      setError(null);
    } catch (err) {
      setError('Failed to fetch tasks');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskService.deleteTask(id);
        fetchTasks(); // Refresh the list
      } catch (err) {
        setError('Failed to delete task');
        console.error('Error deleting task:', err);
      }
    }
  };

  if (loading) {
    return <div>Loading tasks...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <div className="header-actions">
        <h2>Task Management</h2>
        <Link to="/tasks/new" className="btn btn-primary">Add New Task</Link>
      </div>
      
      {tasks.length === 0 ? (
        <p>No tasks found. <Link to="/tasks/new">Add your first task</Link></p>
      ) : (
        <div>
          {tasks.map(task => (
            <div key={task.id} className="customer-card">
              <h3>{task.title}</h3>
              <p><strong>Customer:</strong> {customers[task.customerId]?.name || 'Unknown Customer'}</p>
              <p><strong>Description:</strong> {task.description || 'No description'}</p>
              <p><strong>Due Date:</strong> {task.dueDate || 'Not set'}</p>
              <p><strong>Priority:</strong> <span className={`status-${task.priority.toLowerCase()}`}>{task.priority}</span></p>
              <p><strong>Status:</strong> <span className={`status-${task.status.toLowerCase()}`}>{task.status}</span></p>
              <p><strong>Assigned To:</strong> {task.assignedTo || 'Unassigned'}</p>
              <p><strong>Created:</strong> {task.createdAt}</p>
              <div>
                <Link to={`/tasks/edit/${task.id}`} className="btn btn-primary">Edit</Link>
                <button onClick={() => handleDelete(task.id)} className="btn btn-danger">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TasksList;