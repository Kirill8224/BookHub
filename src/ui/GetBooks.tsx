import { Books } from './Book';
import { Button } from '@mui/material';
import {  useAppSelector } from '../hooks';
import { booksRus } from '../api/selector';
import { useState } from 'react';
import { Error } from './Error';
export function GetBooks(){
  const books= useAppSelector((state)=> state.booksState.docs)
  const errorMessage= useAppSelector((state)=> state.booksState.errorMessage)
  const rusBooks= booksRus(books)
  const [rus, setRus]= useState<boolean>(false)
  const hundleClick= (status: boolean)=>{
    if(status === true){
      setRus(false)
    }
    if(status === false){
      setRus(true)
    }
  }
  return(<div>
    <Error message={errorMessage}/>
    {books && books.length > 0 ? 
    <Button onClick={()=>{hundleClick(rus)}}>{rus ? 'книги на всех языках' : 'книиги на русском'}</Button> : 
    !errorMessage && <h2>книг не найдено...</h2>}
    {rusBooks && rus ? <Books books= {rusBooks}/> : <Books books= {books}/>}
  </div>)
  }