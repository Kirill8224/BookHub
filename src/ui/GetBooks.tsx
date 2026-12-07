import { Books } from './Book';
import { Button } from '@mui/material';
import {  useAppSelector } from '../hooks';
import { booksRus } from '../api/selector';
import { useEffect, useState } from 'react';
import { useAppDispatch } from '../hooks';
import { Error } from './Error';
import { useParams } from 'react-router-dom';
import { fetchBooks } from '../booksSlice';
export function GetBooks(){
  const books= useAppSelector((state)=> state.booksState.docs)
  const nameRequest= useAppSelector((state)=> state.booksState.q)
  const loading= useAppSelector((state)=> state.booksState.loading)
  const errorMessage= useAppSelector((state)=> state.booksState.errorMessage)
  const rusBooks= booksRus(books)
  const [rus, setRus]= useState<boolean>(false)
  const nameBook= useParams()
  const dispatch= useAppDispatch()
  console.log(nameBook.name)
  const hundleClick= (status: boolean)=>{
    if(status === true){
      setRus(false)
    }
    if(status === false){
      setRus(true)
    }
  }
  useEffect(()=>{
    if(!nameRequest && nameBook.name){
      dispatch(fetchBooks(nameBook.name)).unwrap()
    }
  }, [nameRequest])
  if(!loading)
{  return(<div>
    <Error message={errorMessage}/>
    {books && books.length > 0 ? 
    <Button onClick={()=>{hundleClick(rus)}}>{rus ? 'книги на всех языках' : 'книиги на русском'}</Button> : 
    !errorMessage && <h2>книг не найдено...</h2>}
    {rusBooks && rus ? <Books books= {rusBooks}/> : <Books books= {books}/>}
  </div>)}
  if(loading){
    return(<h1>загрузка</h1>)
  }
  else{return(<p>неизвестная ошибка</p>)}
  }