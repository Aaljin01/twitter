import React, { useContext, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import DataContext from './context/DataContext';

const Edit = () => {
    const {handleEdit, posts , setEditBody , setEditTitle , editTitle , editBody} = useContext(DataContext)
    console.log(posts);
    
    const {id} = useParams();
    console.log(id);
    
    const post = posts.find(post =>(post.id).toString() === id);
    console.log(post);
    
    useEffect(()=>{
        if(post){
            setEditTitle(post.title);
            setEditBody(post.body);
        }
    },[post, setEditBody,setEditTitle])
  return (
    <main className='NewPost'>
        { 
        <>
        <h2>Edit Post</h2>
        <form action="" className='newPostForm' onSubmit={(e)=>e.preventDefault()}>
            <label htmlFor="">Title</label>
            <input type="text" 
            required
            id='postTitle'
            value={editTitle}
            onChange={(e)=>{setEditTitle(e.target.value)}}
            />
            <label htmlFor="">Title</label>
            <input type="text" 
            required
            id='postBody'
            value={editBody}
            onChange={(e)=>{setEditBody(e.target.value)}}
            />
            <button type='sumbit' onClick={()=>{handleEdit(post.id)}}>Sumbit</button>
        </form>
        </>}
    </main>
  )
}

export default Edit