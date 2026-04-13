'use client'

import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function Home() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState<any[]>([])

  // 🔹 Buscar tarefas
  async function loadTasks() {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false })

    console.log('LOAD:', data, error)

    setTasks(data || [])
  }

  // 🔹 Adicionar tarefa
  async function addTask() {
    if (!task) return

    const { error } = await supabase
      .from('tasks')
      .insert({ title: task })

    console.log('INSERT:', error)

    setTask('')
    loadTasks()
  }

  // 🔹 Deletar tarefa
  async function deleteTask(id: number) {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id)

    console.log('DELETE:', error)

    loadTasks()
  }

  // 🔹 Marcar como concluída
  async function toggleTask(id: number, done: boolean) {
    const { error } = await supabase
      .from('tasks')
      .update({ done: !done })
      .eq('id', id)

    console.log('UPDATE:', error)

    loadTasks()
  }

  // 🔹 Carregar ao abrir
  useEffect(() => {
    loadTasks()
  }, [])

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>TarefaApp</h1>

      <div style={styles.inputContainer}>
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={styles.input}
           style={{
            ...styles.input,
            color: '#000'
  }}
        />

        <button
          onClick={addTask}
          disabled={!task}
          style={{
            ...styles.addButton,
            opacity: task ? 1 : 0.5
          }}
        >
          Adicionar
        </button>
      </div>

      <ul style={styles.list}>
        {tasks.map((t) => (
          <li key={t.id} style={styles.item}>
            
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => toggleTask(t.id, t.done)}
            />

            <span
  style={{
    ...styles.text,
    textDecoration: t.done ? 'line-through' : 'none',
    color: t.done ? '#7f8fa6' : '#0f1114'
  }}
>
  {t.title}
</span>

            <button
              onClick={() => deleteTask(t.id)}
              style={styles.deleteButton}
            >
              ❌
            </button>

          </li>
        ))}
      </ul>
    </div>
  )
}

// 🎨 Estilos simples
const styles = {
  container: {
    margin: 0,
    padding: 20,
    fontFamily: 'Arial',
    backgroundColor: '#ffffff',
    minHeight: '100vh',
    width: '100%',
  },

  title: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#090d13'
  },

  inputContainer: {
    display: 'flex',
    gap: 10,
    marginBottom: 20
  },

  input: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    borderRadius: 8,
    border: '1px solid #dcdde1',
    outline: 'none'
  },

  addButton: {
    padding: '12px 20px',
    cursor: 'pointer',
    borderRadius: 8,
    border: 'none',
    backgroundColor: '#4cd137',
    color: '#fff',
    fontWeight: 'bold'
  },

  list: {
    listStyle: 'none',
    padding: 0,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  },

  item: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderBottom: '1px solid #f1f2f6'
  },

  text: {
    flex: 1,
    color: '#2f3640',
    fontSize: 16
  },

  deleteButton: {
    background: '#e84118',
    border: 'none',
    cursor: 'pointer',
    color: '#fff',
    padding: '6px 10px',
    borderRadius: 6
  }
}