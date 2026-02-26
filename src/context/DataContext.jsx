import {  createContext,useState ,useEffect} from "react";

import api from '../api/post'
import { format } from "date-fns";

import {useNavigate} from 'react-router-dom'



const DataContext = createContext({});

export const DataProvider = ({ children })=>{
    const [posts,setPost] = useState([]);
    const [search,setSearch] = useState('');
    const [searchResult,setSearchResult] = useState([]);
    const [postTitle,setPostTitle] = useState('');
    const [postBody,setPostBody] = useState('');
    const [editTitle,setEditTitle] = useState('');
    const [editBody,setEditBody] = useState('');
    const navigate = useNavigate()

  const handleSubmit = async(e)=>{
    e.preventDefault();
    const id = (posts.length ? Math.max(...posts.map(post => post.id))+1 : 1 ).toString();
   
    const datetime = format(new Date(), 'MMMM dd yyyy pp');

    const newPost = {id,title:postTitle,datetime,body:postBody};
    try{
      const response = await api.post('/posts', newPost)
      const allPost = [...posts,newPost]
      setPost(allPost);
      setPostTitle(''); 
      setPostBody('')
      navigate('/');
    }
    catch(err){
        if(err.response){
          console.log(err.response.data);
          console.log(err.response.status);
        }
        else{
          console.log(`Error:${err.message}`);
    
        }
      }
  }

  const handleEdit = async(id)=>{
    const datetime = format(new Date(), 'MMMM dd yyyy pp');
    const updatePost = {id , title: editTitle,datetime, body:editBody};
    try{
      const response = await api.put(`/posts/${id}`,updatePost);
      setPost(posts.map(post=>post.id === id ? {...response.data} : post));
      setEditTitle("")
      setEditBody("");
      navigate('/')
    }
    catch (err){
      console.log(`Error: ${err.message}`);
    }
  }

  useEffect(()=>{
    const feachPost = async()=>{
      try{
        const response = await api.get('/posts');
        setPost(response.data)
      }
      catch(err){
        if(err.response){
          console.log(err.response.data);
          console.log(err.response.status);
        }
        else{
          console.log(`Error:${err.message}`);
    
        }
      }
    }
    feachPost()
  },[])

  useEffect(()=>{
    const filterResult = posts.filter((post)=>
      ((post.body).toLowerCase()).includes(search.toLowerCase())
      || ((post.title).toLowerCase()).includes(search.toLowerCase())
    )
    setSearchResult(filterResult.reverse());
  },[posts,search])

  const handleDelete = async(id)=>{
    try{
      await api.delete(`/posts/${id}`);
      const postList = posts.filter(post => post.id !== id)
      setPost(postList) 
      navigate('/');
    }
    catch(err){
      console.log(`Error:${err.message}`);
    }
  }
  return(
    <DataContext.Provider value={{search,
                            setSearch,
                            searchResult,
                            handleSubmit,
                            postTitle,
                            setPostTitle,
                            postBody,
                            setPostBody,
                            posts,
                            handleDelete,
                            handleEdit, 
                            setEditBody , 
                            setEditTitle , 
                            editTitle , 
                            editBody}}>
        {children}
    </DataContext.Provider>
  )
}

export default DataContext