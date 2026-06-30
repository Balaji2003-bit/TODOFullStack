import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {PieChart, Pie, Cell, Tooltip, Legend,} from "recharts";
import './App.css'

const Tasks = () => {
    const API = import.meta.env.VITE_API_URL;
    const [inputTask,setInputTask] = useState("");
    const [complete,setComplete] = useState(false);
    const [tasks,setTasks] = useState([]);
    const [editTask,setEditTask] = useState(null);
    const [search,setSearch] = useState("");
    const [priority,setPriority] = useState("All");
    const [category, setCategory] = useState("Study"); 
    const [categoryFilter, setCategoryFilter] = useState("All"); 
    const [dueDate, setDueDate] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [pinned,setPinned] = useState(false);
    const [description,setDescription] = useState("");
    const [darkMode, setDarkMode] = useState(
        localStorage.getItem("darkMode") === "true"
    );
    const navigate = useNavigate();

    useEffect(()=>{
        fetchTask();
    },[]);

    useEffect(() => {
        localStorage.setItem("darkMode", darkMode);
    }, [darkMode]);

    const fetchTask = async()=>{
        const headers = {
            Authorization: localStorage.getItem("token")
        }
        try{
            const res = await axios.get(`${API}/task`,{headers});
            setTasks(res.data.task);
        }
        catch(error){
            toast.error("Something went wrong");
            console.log(error);
        }
    }

    const addTask = async()=>{
        if (!inputTask.trim()) {
            return toast.error("Task cannot be empty");
        }
        const headers = {
            Authorization: localStorage.getItem("token")
        }
        try{
            if(editTask){
                const res = await axios.put(`${API}/task/${editTask}`,
                    { task: inputTask,
                    complete,
                    priority,
                    category, 
                    pinned,
                    dueDate,
                    description,
                },{headers});
                toast.success("Task Updated Successfully");

            }else{
                const res = await axios.post(`${API}/task`,{
                    task: inputTask,
                    complete,
                    priority,
                    category,
                    pinned,
                    dueDate,
                    description,
                },{headers}); 
                toast.success("Task Added Successfully");
            } 
            await fetchTask(); 

            setInputTask("");
            setEditTask(null);
            setComplete(false); 
            setPriority("All");
            setCategory("Study");
            setDueDate("");
            setPinned(false);
            setDescription("");

        }
        catch(error){
            toast.error("Something went wrong");
            console.log(error);
        }
    }

    const toggleComplete = async(item) =>{
         const headers = {
            Authorization: localStorage.getItem("token")
        }
        try{
            const res = await axios.put(`${API}/task/${item._id}`,
            { task: item.task,
              complete: !item.complete },{headers});
              toast.success(item.complete? "Task Marked Pending" : "Task Completed" );
              await fetchTask();
        }
        catch(error){
            toast.error("Something went wrong");
            console.log(error);
        }
    }


    const togglePin = async (item) => {
        const headers = {
            Authorization: localStorage.getItem("token"),
        };

    try {
            await axios.put(`${API}/task/${item._id}`,
            {
                task: item.task,
                complete: item.complete,
                priority: item.priority,
                category: item.category,
                dueDate: item.dueDate,
                pinned: !item.pinned,
                description: item.description,
            },
                { headers });
                toast.success(item.pinned? "Task UnPinned" : "Task Pinned" );
                await fetchTask();

        }catch (error) {
            console.log(error);
        }
    };

    const delTask = async(id) =>{
        const headers = {
            Authorization: localStorage.getItem("token")
        }
         try{
            const res = await axios.delete(`${API}/task/${id}`,{headers});
            toast.success("Task Deleted");
            setTasks( tasks.filter((task)=> task._id !== id));
         }
        catch(error){
            toast.error("Something went wrong");
            console.log(error);
        }
    }

    const editBtn = (item) =>{
       setInputTask(item.task);
       setComplete(item.complete);
       setPriority(item.priority);
       setCategory(item.category);
       setDueDate(item.dueDate?.split("T")[0]);
       setPinned(item.pinned);
       setDescription(item.description);
       setEditTask(item._id);
    }

    const totalComplete = tasks.filter(task => task.complete).length;
    const totalPending = tasks.filter(task => !task.complete).length;
    const completionRate = tasks.length === 0? 0 : Math.round((totalComplete / tasks.length) * 100);

    const chartData = [
        {
            name: "Completed",
            value: totalComplete,
        },
        {
            name: "Pending",
            value: totalPending,
        },
    ];

    const filteredTasks = tasks

    .filter(item => item.task.toLowerCase().includes(search.toLowerCase()))

    .sort((a,b) =>{
       if(a.pinned !== b.pinned){
            return Number(b.pinned) - Number(a.pinned);
       }
       const order = {
             High: 3,
             Medium: 2,
             Low: 1,
        };
        return order[b.priority] - order[a.priority];
    })

    .filter((item) =>{
        if (categoryFilter === "All") return true;
        return item.category === categoryFilter
    })

    .filter(item => {
        if (statusFilter === "Completed") return item.complete;
        if (statusFilter === "Pending") return !item.complete;  
        return true;
    })

    const overDueTasks = tasks.filter(item => item.dueDate && !item.complete && new Date(item.dueDate) < new Date()).length;
    
  return (
    <div className={darkMode ? "dashboard dark" : "dashboard light"}>
        <div className="dashboard-container">

            <div className="dashboard-header">
                    <h1>📋 My Tasks</h1>
                <div className="header-actions">
                    <button className="profile-btn" onClick={()=> navigate('/Profile')}>👤 Profile</button>
                    <button className="theme-btn" onClick={() =>setDarkMode(!darkMode)}>{ darkMode? "☀️ Light Mode" : "🌙 Dark Mode" }</button>
                </div>
            </div>

                <div className="stats">
                    <div className="card">
                    <h3>✅ CompleteTasks</h3>
                    <p>{totalComplete}</p>
                    </div>
                    <div className="card">
                    <h3>⏳ PendingTasks</h3>
                    <p>{totalPending}</p>
                    </div>
                    <div className="card">
                    <h3>📋 Total Tasks</h3>
                    <p>{tasks.length}</p>
                </div>
             </div>

             <div className="task-form">
                <input type="text" placeholder='📋 Task...'
                value={inputTask} onChange={(e)=>{setInputTask(e.target.value)}} />

                <textarea placeholder=' description...' 
                value={description} onChange={(e)=>setDescription(e.target.value)}></textarea>

                <button className="add-btn" onClick={addTask}>{editTask? "Update" : "Add"}</button>
            </div>

             <div className="filters">
                 <input type="text" placeholder='🔍 Search...' value={search} onChange={(e)=>setSearch(e.target.value)} />

                  <select value={category} onChange={(e)=>setCategory(e.target.value)}>
                    <option value="📚 Study">📚 Study</option>
                    <option value="💼 Work">💼 Work</option>
                    <option value="🏠 Personal">🏠 Personal</option>
                    <option value="💪 Health">💪 Health</option>
                    <option value="🛒 Shopping">🛒 Shopping</option>
                </select>

                <select value={priority} onChange={(e)=>setPriority(e.target.value)}>
                    <option value="🔴 High">🔴 High</option>
                    <option value="🟡 Medium">🟡 Medium</option>
                    <option value="🟢 Low">🟢 Low</option>
                </select>

                <select value={categoryFilter} onChange={(e)=>setCategoryFilter(e.target.value)}>
                    <option value="All">All</option>
                    <option value="Study">📚 Study</option>
                    <option value="Work">💼 Work</option>
                    <option value="Personal">🏠 Personal</option>
                    <option value="Health">💪 Health</option>
                    <option value="Shopping">🛒 Shopping</option>
                </select>

                <input type="date" value={dueDate} onChange={(e)=> setDueDate(e.target.value)}/>
             </div>

            <div className="dashboard-info">
                <div className="chart-box">
            <PieChart width={400} height={300}>
                <Pie
                    data={chartData}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                >
                    <Cell fill="#22c55e" />
                    <Cell fill="#ef4444" />
                </Pie>
                <Tooltip />
                <Legend />
                </PieChart>
                </div>

                <div className="progress-card">
                    <h3>📈 Progress</h3>
                    <h1>{completionRate}%</h1>
                    <p>🚨 Overdue Tasks: {overDueTasks}</p>
                </div>

            </div>

            <div className="filter-buttons">
                <button onClick={() => setStatusFilter("All")}>All</button>
                <button onClick={() => setStatusFilter("Completed")}>✅ Completed</button>
                <button onClick={() => setStatusFilter("Pending")}>⏳ Pending</button>
            </div>

            <h2 className="task-title">📋 Your Tasks</h2>

            <div className="task-grid">

            {filteredTasks.length === 0 ? (

                <div className="empty-state">
                    <h2>📭</h2>
                    <h3>No Tasks Found</h3>
                    <p>Create your first task to get started.</p>
                    </div>
            ) : (        
            filteredTasks?.map((item)=>
                <div key={item._id} className="task-card">

                    <h3>{item.pinned && "📌"} {item.task}</h3>
                    <p>{item.description || "No description"}</p>  
                    <p className={item.complete ? "status completed" : "status pending"}>{item.complete? "✅ Completed" : "⏳ Pending"}</p>

                    <div className="task-tags">
                        <span>Category: {item.category}</span>
                        <span>Priority: {item.priority}</span>
                    </div>

                    <div className="overdue-badge">                   
                        {   item.dueDate && !item.complete &&
                            new Date(item.dueDate) < new Date() && (
                            <p>🚨 Overdue</p>
                        )}
                    </div>

                    <div className="task-dates">
                        <p>📅 {item.dueDate ? `Due: ${new Date (item.dueDate).toLocaleString()}` : "No Due Date"}</p>
                        <p>  {new Date(item.createdAt).toLocaleDateString("en-IN",{
                            day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'
                        })}</p>
                    </div>

                    <div className="task-actions">
                    <button className="pin-btn" onClick={()=> togglePin(item)}>{item.pinned? "📌 Unpin" : "📍 Pin"}</button>    
                    <button className="complete-btn" onClick={()=> toggleComplete(item)}>{item.complete? "✅ Completed" : "⏳ Pending"}</button>
                    <button className="edit-btn" onClick={()=> editBtn(item)}>✏️ Edit</button>
                    <button className="delete-btn" onClick={()=> delTask(item._id)}>🗑️ Del</button>
                    </div>

                </div>
            ))}    
            
         </div>
         </div>

    </div>
  )
}

export default Tasks