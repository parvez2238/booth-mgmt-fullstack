import React, { useEffect, useState } from "react"
import api from "../utils/api"

export default function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=> {
    async function load() {
      try {
        const res = await api.get("/v1/tasks")
        setTasks(res.data)
      } catch(err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return <p>Loading...</p>
  return (
    <div>
      <h2>Tasks</h2>
      {tasks.length === 0 ? <p>No tasks</p> : (
        <ul>
          {tasks.map(t => <li key={t._id}><strong>{t.title}</strong> — {t.status}</li>)}
        </ul>
      )}
    </div>
  )
}
