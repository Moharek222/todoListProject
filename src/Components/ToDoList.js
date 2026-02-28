import { Container, Grid } from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import ToDo from "./ToDo";
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { v4 as uuidv4 } from 'uuid';
import { TodosContext } from '../Contexts/todosContext';
import { ToastContext } from "../Contexts/ToastContext";
import { useContext, useEffect, useState, useMemo } from "react";
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

export default function ToDoList() {

    // start of hooks
    const [propTodo, setPropTodo] = useState({})
    const [displayDisplayTodos, SetDisplayDisplayTodos] = useState("all");
    const [titleInput, SetTitleInput] = useState("");
    const [showDeleteAlert, setshowDeleteAlert] = useState(false);
    const [showUpdateAlert, setshowUpdateAlert] = useState(false)
    const { todos, SetToDos } = useContext(TodosContext);
    const {showhideToast} = useContext(ToastContext)
    // end of hooks

    const completedTodos = useMemo(() => {
        return todos.filter((td) => {
            return td.isCompleted
        })
    }, [todos])

    const notCompletedTodos = useMemo(() => {
        return todos.filter((td) => {
            return !td.isCompleted
        })
    }, [todos])

    let todosToBeRended = todos;
    if (displayDisplayTodos === "not-done") {
        todosToBeRended = notCompletedTodos;
    }
    if (displayDisplayTodos === "done") {
        todosToBeRended = completedTodos;
    }

    function handelAddTask() {
        const newToDo = {
            id: uuidv4(),
            title: titleInput,
            details: "",
            isCompleted: false,
        };
        const updatedTodos = [...todos, (newToDo)]
        SetToDos(updatedTodos);

        localStorage.setItem("todos", JSON.stringify(updatedTodos));
        SetTitleInput("")
        showhideToast("Todo added successfully");
    };

    function changeDisplay(e) {
        SetDisplayDisplayTodos(e.target.value)
    }
    useEffect(() => {
        const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? []
        SetToDos(storageTodos)
    }, [])

    // handel delete
    function handelDeleteClose() {
        setshowDeleteAlert(false)
    }

    function showDeleteDialog(todo) {
        setPropTodo(todo)
        setshowDeleteAlert(true)
    }

    function handelDelete() {
        const updatedTodos = todos.filter((td) => {
            return td.id !== propTodo.id
        })
        SetToDos(updatedTodos)
        localStorage.setItem("todos", JSON.stringify(updatedTodos));
        setshowDeleteAlert(false)
        showhideToast("Deleted Successfully")
    }
    // end of handel delete

    // handel update
    function showUpdateDialog(todo) {
        setPropTodo(todo)
        setshowUpdateAlert(true)
    }
    function handelUpdate() {
        const updatedTodos = todos.map((td) => {
            if (td.id === propTodo.id) {
                
                return { ...td,
                    title: propTodo.title, 
                    details: propTodo.details
                }
                
            } else { 
                return td
            }
        })

        SetToDos(updatedTodos);
        setshowUpdateAlert(false);
        localStorage.setItem("todos", JSON.stringify(updatedTodos));
        showhideToast("Updateded Successfully")
    }
    function handelUpdateClose() {
            setshowUpdateAlert(false);
        }
    // end of handel update 

    const mapedTodos = todosToBeRended.map((t) => {
        return <ToDo key={t.id} todo={t} 
        showDelete={showDeleteDialog} 
        showUpdate={showUpdateDialog} 
        />
    })

    return (
        <>
            {/* delete modal */}
            <Dialog
                onClose={handelDeleteClose}
                open={showDeleteAlert}
            >
                <DialogTitle id="alert-dialog-title">
                    {"confirm deletion"}
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description" style={{ minWidth: '25rem' }}>
                        Are you sure you want to delete this task ?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setshowDeleteAlert(false)}>close</Button>
                    <Button autoFocus onClick={handelDelete}>
                        Yes,delete the task
                    </Button>
                </DialogActions>
            </Dialog>
            {/* end */}

            {/* update modal */}
            <Dialog open={showUpdateAlert} onClose={handelUpdateClose} >
                <DialogTitle>update task</DialogTitle>
                <DialogContent sx={{ minWidth: '30rem' }}>
                    <form id="update-form">
                        <TextField
                            autoFocus
                            required
                            margin="dense"
                            id="name"
                            name="title "
                            label="title"
                            type="text"
                            fullWidth
                            variant="standard"
                            value={propTodo?.title}
                            onChange={(e) => setPropTodo({ ...propTodo, title: e.target.value })}
                        />
                        <TextField
                            autoFocus
                            required
                            margin="dense"
                            id="name"
                            name="details"
                            label="details"
                            type="text"
                            fullWidth
                            variant="standard"
                            value={propTodo?.details}
                            onChange={(e) => setPropTodo({ ...propTodo, details: e.target.value })}
                        />
                    </form>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handelUpdateClose}>Cancel</Button>
                    <Button type="submit" form="subscription-form" onClick={handelUpdate}>
                        update
                    </Button>
                </DialogActions>
            </Dialog>
            {/* end */}

        {/* The Structure*/}
            <Container maxWidth="sm">
                <Card sx={{ minWidth: 275 }} style={{
                    maxHeight: "80vh",
                    overflow: 'scroll'
                }}>
                    <CardContent>
                        <Typography
                            variant="h3"
                            gutterBottom

                        >
                            To-Do List
                            <Divider variant="middle" />

                            {/* filter Buttons */}
                            <ToggleButtonGroup
                                exclusive
                                value={displayDisplayTodos}
                                onChange={changeDisplay}
                                aria-label="text alignment"
                                color="primary"
                            >
                                <ToggleButton
                                    value="all"
                                    sx={{ color: "black" }}>
                                    All
                                </ToggleButton>

                                <ToggleButton
                                    value="done"
                                    sx={{ color: "black" }} >
                                    Done ✅
                                </ToggleButton>

                                <ToggleButton
                                    value="not-done"
                                    sx={{ color: "black" }}>
                                    Not Done❌
                                </ToggleButton>
                            </ToggleButtonGroup>
                            {/* todos */}
                            {mapedTodos}
                            {/* add todo */}
                            <Grid container
                                spacing={2}
                                display={"flex"}
                                justifyContent={"space-between"}
                                alignItems={"center"}
                            >
                                <Grid size={8} textAlign={'left'} marginTop={"10px"}>
                                    <TextField
                                        sx={{ width: '100%' }}
                                        label="task"
                                        variant="outlined"
                                        value={titleInput}
                                        onChange={(e) => SetTitleInput(e.target.value)}
                                    />
                                </Grid>

                                <Grid size={4}>
                                    <Button variant="contained"
                                        style={{
                                            width: '100%',
                                            height: '50px',
                                            borderRadius: '10px'
                                        }}
                                        onClick={handelAddTask}
                                        disabled={titleInput.length == 0}
                                    >
                                        add
                                    </Button>
                                </Grid>
                            </Grid>
                        </Typography>
                    </CardContent>
                </Card>
            </Container>
            {/* end */}
        </>
    );
}