import { Input, Button} from '@mui/material';
import { useAppDispatch, useAppSelector } from '../hooks';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { searchClick } from '../bbl/searchClick';

function App() {
  const loading= useAppSelector((state)=>state.booksState.loading)
  const dispatch= useAppDispatch()
  const error= useAppSelector((state)=>state.booksState.error)
  const navigate= useNavigate()
  const {register, handleSubmit}= useForm<{name: string}>()
   const handleClick= async (data: {name: string})=>{
   searchClick(data, dispatch, navigate)
   }
  return (
    <div>
      <h1>Book Explorer</h1>
      <form onSubmit={handleSubmit(handleClick)}> 
        <Input {...register('name')}></Input>
        <Button type='submit' disabled={loading} variant='contained' color='success'>Найти книги</Button>
      </form>
      {loading && <h1>загрузка</h1>}
      {error && <h1 style={{color: 'red'}}>ошибка</h1>}
    </div>
  );
}
export default App;

