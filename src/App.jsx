
import { useState } from 'react'
import './App.css'

function App() {
  const [head, sethead] = useState('')
  const [det, setdet] = useState('')
  const [task, settask] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('tasks')) || []
    } catch {
      return []
    }
  })

  const submit = (e) => {
    e.preventDefault()

    const copytask = [...task]
    copytask.push({ head, det })

    localStorage.setItem('tasks', JSON.stringify(copytask))
    settask(copytask)

    sethead('')
    setdet('')
  }

  const dlt = (id) => {
    const copytask = [...task]
    copytask.splice(id, 1)

    settask(copytask)
    localStorage.setItem('tasks', JSON.stringify(copytask))
  }

  return (
    <div className='flex gap-10 h-screen overflow-hidden'>

      <div className='p-10 flex flex-col w-100 gap-2 shrink-0'>

        <input
          type="text"
          placeholder="Enter Notes Details"
          value={head}
          onChange={(e) => {
            sethead(e.target.value)
          }}
          className='bg-amber-200 py-2 px-5 font-medium border-2 border-black'
        />

        <textarea
          placeholder='Enter Notes Details'
          value={det}
          onChange={(e) => {
            setdet(e.target.value)
          }}
          className='bg-amber-200 px-5 py-2 h-30 border-2 font-medium border-black'
        />

        <button
          onClick={submit}
          className='bg-green-400 font-bold h-15 border-2 border-black cursor-pointer active:scale-95'
        >
          Add
        </button>

      </div>

      <div
        id='notes'
        className='flex-1 p-10 flex gap-7 flex-wrap content-start overflow-y-auto'
      >
        {task.map((e, idx) => {
          return (
            <div
              key={idx}
              className='h-60 w-45 p-5 rounded-xl shrink-0 overflow-hidden hover:-translate-y-1 transition-all duration-200 bg-cover bg-center relative'
              style={{
                backgroundImage: `url("https://tse1.mm.bing.net/th/id/OIP.7wraLQgND7-Cy_6ZbisBVwHaH4?r=0&pid=Api&h=220&P=0")`
              }}
            >
              <h3 className='font-bold pt-4 text-xl leading-tight mb-1.5 line-clamp-2'>
                {e.head}
              </h3>

              <p className='text-gray-700 leading-relaxed line-clamp-5'>
                {e.det}
              </p>

              <button
                onClick={() => {
                  dlt(idx)
                }}
                className='bg-red-700 absolute bottom-4 right-2 text-white rounded py-0.95 px-1 cursor-pointer active:scale-95'
              >
                Delete
              </button>
            </div>
          )
        })}
      </div>

    </div>
  )
}

export default App
