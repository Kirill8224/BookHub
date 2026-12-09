import { Input, Button} from '@mui/material';
import { fetchBooks } from '../booksSlice';
import { useAppDispatch, useAppSelector } from '../hooks';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';

function App() {
  const loading= useAppSelector((state)=>state.booksState.loading)
  const dispatch= useAppDispatch()
   const handleClick= async (data: {name: string})=>{
    await dispatch(fetchBooks(data.name))
    await navigate(`books/${data.name}`)
   }
   const error= useAppSelector((state)=>state.booksState.error)
   const navigate= useNavigate()
   const {register, handleSubmit, getValues}= useForm<{name: string}>()
  return (
    <div>
      <h1>Book Explorer</h1>
      <form onSubmit={handleSubmit(handleClick)}> 
        <Input {...register('name')}></Input>
        <Button type='submit' disabled={loading} variant='contained' color='success' onClick= {()=>{getValues('name').length < 2 && alert('введите название')}}>Найти книги</Button>
      </form>
      {loading && <h1>загрузка</h1>}
      {error && <h1 style={{color: 'red'}}>ошибка</h1>}
    </div>
  );
}
export default App;

