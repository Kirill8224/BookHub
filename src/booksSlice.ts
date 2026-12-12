import { searchBooks } from "./api/SearchBooks";
import { hundleErrorMessage } from "./api/hundleErrorMessage.ts";
import type { Data } from './types.ts'
import { createAppSlice } from "./createAppSlices.ts";
import type { PayloadAction } from "@reduxjs/toolkit";
const initialState: Data= {
    docs: [],
    q: '',
    loading: false,
    error: false,
    errorMessage: null
}
const booksReducer= createAppSlice({
    name: 'BooksSlise',
    initialState,
    reducers: (create)=>({
        makeError: create.reducer((state, action: PayloadAction<string>)=>{
            state.error= true
            state.errorMessage= action.payload
        }),
        fetchBooks: create.asyncThunk.withTypes<{rejectValue: string}>()(
            async (action: string, thunkApi)=>{
                try {
                const res= await searchBooks(action)
                return(res)
                    
                } catch (error) {
                    return(hundleErrorMessage(thunkApi, 'ошибка сервера'))
                }
            },
            {
                pending: (state)=>{
                    state.loading= true
                    state.error= false
                    state.errorMessage= null
                },
                fulfilled: (state, action)=>{
                    state.docs= action.payload.docs
                    state.q= action.payload.q
                    state.error= false
                    state.errorMessage= null
                },
                rejected: (state, action)=>{
                    state.error= true
                    state.errorMessage ??= action.payload ?? null
                },
                settled: (state)=>{
                    state.loading= false
                },
                options: {
                    condition: (BookName, ThunkApi)=>{
                        const state= ThunkApi.getState() as {booksState: Data}
                        if(!BookName){
                            return false
                        }
                        return !state.booksState.loading
                    }
                }
            }
        )
    })
        }
)

export const fetchBooks= booksReducer.actions.fetchBooks
export const makeError= booksReducer.actions.makeError
export default booksReducer.reducer
 

