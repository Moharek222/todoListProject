
import './App.css';
import ToDoList from './Components/ToDoList';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { TodosContext } from './Contexts/todosContext';
import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react'
import MySnakBar from './Components/MySnakBar';
import {ToastContext} from './Contexts/ToastContext'

function App() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("done");
  function showhideToast(message){
    setOpen(true)
    setMessage(message)
    setTimeout(() => {
      setOpen(false)
    },2000);
  }
  const Inittodos = [
    {
      id: uuidv4(),
      title: 'reding a novel',
      details: 'the begginnig after the end',
      isCompleted: false
    },
    {
      id: uuidv4(),
      title: 'watch anime',
      details: 'naruto',
      isCompleted: false
    },
    {
      id: uuidv4(),
      title: 'study react',
      details: 'tarmize',
      isCompleted: false
    },
  ];
  const [todos, SetToDos] = useState(Inittodos);
  const theme = createTheme({
    typography: {
      fontFamily: [
        'mo']
    },
    palette: {
      primary: {
        main: "#01579b"
      }
    }
  });
  return (
    <ThemeProvider theme={theme}>
      <ToastContext.Provider value={{showhideToast}}>
      <div className="App" style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#191b1f",
      }}>
        
        <MySnakBar open={open} message={message}/>
        
        <TodosContext.Provider value={{ todos, SetToDos }}>
          <ToDoList />
        </TodosContext.Provider>
      </div>
      </ToastContext.Provider>
    </ThemeProvider>
  );
}

export default App;