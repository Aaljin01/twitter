import React, { useContext } from 'react'
import Feed from './Feed'
import DataContext from './context/DataContext'

const Home = () => {
  const {searchResult ,posts} = useContext(DataContext)
  return (
    <main className='Home'>
      {posts.length ? (<Feed posts={searchResult}/>): (
          <p style={{marginTop:"2rem"}}>No Post to display</p>
      )}
    </main>
  )
}

export default Home