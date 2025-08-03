import React from 'react'

const Card = ({ note, deleteNote }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 p-5 hover:shadow-xl transition-all duration-200 mb-4">
      <div className="flex justify-between items-start mb-3">
        {note.title && (
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white break-words">{note.title}</h3>
        )}
        <button
          onClick={() => deleteNote(note.id)}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
          title="Delete note" 
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>

      {note.content && (
        <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{note.content}</p>
      )}
    </div>
  )
}

const Cards = ({ notes, deleteNote }) => {
  if (notes.length === 0) {
    return (
      <div className="text-center py-16">
        <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">No notes yet</h3>
        <p className="mt-2 text-gray-500 dark:text-gray-400">Create your first note above!</p>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {notes.map((note) => (
          <Card key={note.id} note={note} deleteNote={deleteNote} />
        ))}
      </div>
    </div>
  )
}

export default Cards
