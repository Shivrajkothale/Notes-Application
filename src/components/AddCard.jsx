import React, { useState } from 'react'

const AddCard = ({ addNote }) => {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const handleAddNote = () => {
    if (content.trim() || title.trim()) {
      addNote(title, content)
      setTitle('')
      setContent('')
    }
  }

  return (
    <div className="max-w-2xl mx-auto mb-10 px-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 p-6">
        <input
          type="text"
          placeholder="Enter a title for your note..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full mb-4 px-4 py-3 text-lg font-medium text-gray-800 dark:text-white bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg outline-none focus:ring-2 focus:ring-yellow-400 transition placeholder-gray-400 dark:placeholder-gray-500"
        />

        <textarea
          placeholder="Start typing your thoughts here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full mb-6 px-4 py-3 text-gray-700 dark:text-gray-100 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg outline-none focus:ring-2 focus:ring-yellow-400 transition resize-none placeholder-gray-400 dark:placeholder-gray-500"
          rows="5"
        />

        <button
          onClick={handleAddNote}
          className="w-full py-3 text-gray-900 font-semibold rounded-lg transition-all duration-300 transform hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2"
          style={{ backgroundColor: '#9C725D' }}        >
          Add Note
        </button>
      </div>
    </div>
  )
}

export default AddCard
