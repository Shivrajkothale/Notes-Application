import React from 'react'
import Navbar from '../components/Navbar'
import Cards from '../components/Cards'
import AddCard from '../components/AddCard' 
const Home = ({ notes, addNote, deleteNote }) => {
    return (
        <div className="min-h-screen bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/image.jpg')" }}>
            <Navbar />
            <div className="container mx-auto px-4 py-6">
                <AddCard addNote={addNote} />
                <Cards 
                    notes={notes} 
                    deleteNote={deleteNote} 
                />
            </div>
        </div>
    )
}

export default Home
