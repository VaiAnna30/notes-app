import React, { useState } from 'react'
import { X } from 'lucide-react';
const App = () => {

  const [title, setTitle] = useState("")
  const [details, setDetails] = useState("")
  const [tasks, setTasks] = useState([])
  
  
  const submitHandler = (e) => {
    e.preventDefault();
    const newTask = {
      date: new Date().getTime(),
      title,
      details
    }
    setTasks([...tasks, newTask]);
    setTitle("");
    setDetails("");
  }

  const deleteNote=(dateToDelete)=>{
    setTasks(tasks.filter(t => t.date !== dateToDelete))
  }
return (
  <div className='min-h-screen w-full flex flex-col items-center justify-center bg-gray-800 p-4'>
    <header>
      <h1 className='text-white text-4xl font-bold mb-6'>Notes App</h1>
    </header>
    <div className='flex flex-col lg:flex-row justify-between gap-10 w-full max-w-6xl'>
      
      {/* Form */}
      <form 
        onSubmit={(e) => submitHandler(e)} 
        className='flex flex-col gap-4 bg-gray-700 p-6 sm:p-8 rounded-lg w-full lg:w-1/3'
      >
        <input 
          type="text"
          placeholder="Enter your note here" 
          className="bg-gray-600 font-bold text-white p-2 rounded-lg" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea 
          placeholder='Enter Details' 
          className="h-32 bg-gray-600 text-white p-2 rounded-lg" 
          value={details} 
          onChange={(e) => setDetails(e.target.value)}
        ></textarea>

        <button 
          type="submit" 
          className="bg-blue-300 text-white p-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          Add Note
        </button>
      </form>

      {/* Notes Section */}
      <div className='flex flex-col gap-6 w-full lg:w-2/3'>
        <h1 className='text-white text-2xl font-bold'>Recent Notes</h1>

        <div className='flex flex-wrap gap-4'>
          {tasks.map((task) => (
            <div 
              key={task.date} 
              className='bg-gray-700 p-4 rounded-lg w-full sm:w-64'
            >
              <h2 className='text-white font-bold text-lg'>{task.title}</h2>

              <p className='text-gray-300 mt-2 h-24 overflow-y-auto'>
                {task.details}
              </p>

              <div className='flex items-center justify-between'>
                <h3 className='text-gray-400 text-sm mt-2'>
                  Date: {new Date(task.date).toLocaleDateString()}
                </h3>

                <X 
                  className='text-gray-400 cursor-pointer' 
                  onClick={() => deleteNote(task.date)} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  </div>
)

}

export default App