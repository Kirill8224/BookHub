
import { fetchBooks, makeError } from '../booksSlice';
import type {NavigateFunction } from 'react-router-dom';
import {z} from "zod"
import type { AppDispatch } from '../api/store';

export const searchClick=async (data: {name: string}, dispatch: AppDispatch, navigate: NavigateFunction)=>{
    const cityScema= z.string().min(3)
     try{
     const res= cityScema.safeParse(data.name)
     if(res.success){
     await dispatch(fetchBooks(data.name))
     await navigate(`books/${data.name}`)}
     else{
       alert(`название должно быть от трёх символов ${res.error.issues[0].message}`)
     }
   }
     catch{
       dispatch(makeError('ошибка на сервере'))
       await navigate(`books/error`)
     }
    }