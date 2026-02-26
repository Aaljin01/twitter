import React, { useContext } from 'react'
import { Link, useParams } from 'react-router-dom'
import DataContext from './context/DataContext';

const PostPage = () => {
    const {posts,handleDelete} = useContext(DataContext)
    const {id} = useParams();
    const post = posts.find(post =>(post.id).toString() == id );
  return (
    <main className='PostPage'>
        <article className='post'>
            {post &&
                <>
                    <h2>{post.title}</h2>
                    <p>{post.id}</p>
                    <p className='postDate'>
                        {post.datetime}
                    </p>
                    <p className='postBody'>{post.body}</p>
                    <button onClick={()=> handleDelete(post.id)}>
                        Delete
                    </button>
                    <Link to={`/edit/${post.id}`}> 
                        <button >
                        Edit
                    </button>
                    </Link>
                </>
            }
            {!post &&
                <>
                    <h2>Post Not Found</h2>
                    <p>well that disappointing...</p>
                    <p>
                        <Link to='/'>Visit Out Home</Link>
                    </p>
                </>
            }
        </article>
    </main>
  )
}

export default PostPage