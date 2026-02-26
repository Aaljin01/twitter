import { useEffect, useState } from 'react'
import './App.css'
import Header from './Header'
import Nav from './Nav'
import Home from './Home'
import About from './About'
import NewPost from './NewPost'
import { Routes ,Route} from 'react-router-dom'

import Missing from './Missing'

import PostPage from './PostPage'
import Footer from './Footer'

import Edit from './Edit'

import { DataProvider } from './context/DataContext'

function App() {

  
  

  return (
    <div className='App'>
      <DataProvider>
        <Header title={"Mini Media"}/>
        <Nav />
        
        <Routes>
          <Route path='/' element={<Home/>}/>
            <Route path='/newpost'>
                <Route index  element={
                <NewPost />
                }/>
                <Route path=':id' element={<PostPage/>}/>
            </Route>
            <Route path='/edit/:id' element={<Edit
            
              />}/>
          <Route path='/about' element={<About/>}/>
          <Route path='*' element={<Missing/>}/>
        </Routes>
        <Footer/>
      </DataProvider>
    </div>
  )
}

export default App
