import { Input, Button} from '@mui/material';
import { useState } from 'react';
import { fetchBooks } from '../booksSlice';
import { useAppDispatch, useAppSelector } from '../hooks';
import { useNavigate } from 'react-router-dom';

function App() {
  const [nameBooks, setNameBooks]= useState<string>('')
  const loading= useAppSelector((state)=>state.booksState.loading)
  const dispatch= useAppDispatch()
   const habdleClick= async ()=>{
    await dispatch(fetchBooks(nameBooks))
    await navigate(`books/${nameBooks}`)
   }
   const error= useAppSelector((state)=>state.booksState.error)
   const navigate= useNavigate()
  return (
    <div>
      <h1>Book Explorer</h1>
      <Input onChange={(e)=>{setNameBooks(e.target.value)}}></Input>
      <Button disabled={loading} variant='contained' color='success' onClick= {()=>{nameBooks.length > 2 ? habdleClick() : alert('введите название')}}>Найти книги</Button>
      {loading && <h1>загрузка</h1>}
      {error && <h1 style={{color: 'red'}}>ошибка</h1>}
    </div>
  );
}
export default App;

