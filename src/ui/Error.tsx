export const Error = ({message}: {message: string | null})=>{
    if(message){
        return(<h1 style={{color: 'red'}}>{message}</h1>)
    }
}

