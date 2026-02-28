import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from '@mui/material/Grid';
import CheckIcon from '@mui/icons-material/Check';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { TodosContext } from '../Contexts/todosContext';
import { useContext } from "react";
import { ToastContext } from "../Contexts/ToastContext";
import '../App.css';

export default function ToDo({ todo, showDelete, showUpdate }) {
    const { todos, SetToDos } = useContext(TodosContext);
    const { showhideToast } = useContext(ToastContext)
    //event handelers
    let flage;
    function handelCheckClick() {
        const updatedTodos = todos.map((td) => {
            if (td.id === todo.id) {
                flage = !td.isCompleted;
                td.isCompleted = !td.isCompleted;
            }
            return td
        })
        SetToDos(updatedTodos)
        localStorage.setItem("todos", JSON.stringify(updatedTodos));

        if (flage === true) {
            showhideToast("Completed todo")
        } else {
            showhideToast("Not completed todo")
        }
    }

    function handelUpdateClick() {
        showUpdate(todo)
        // showhideToast("")
    }
    function handelDeleteClick() {
        showDelete(todo)
    }

    // end of event handelers

    return (
        <div>
            <Card className="card">
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid item size={8}>
                            <Typography variant="h4" textAlign={"left"}
                                style={{ textDecoration: todo.isCompleted ? 'line-through' : "none" }} >
                                {todo.title}
                            </Typography>
                            <Typography variant="h6" textAlign={"left"}>
                                {todo.details}
                            </Typography>
                        </Grid>
                        <Grid
                            item
                            size={4}
                            display={"flex"}
                            justifyContent={"space-between"}
                            alignItems={"center"}
                        >
                            <IconButton
                                className="icon-btn"
                                sx={{
                                    background: todo.isCompleted ? "#8bc34a" : "white",
                                    color: todo.isCompleted ? "white" : "#8bc34a",
                                    border: "solid #8bc34a 3px",
                                }}
                                onClick={() => handelCheckClick()}
                            >
                                <CheckIcon />
                            </IconButton>

                            <IconButton
                                className="icon-btn"
                                sx={{
                                    background: "white",
                                    color: "red",
                                    border: "solid red 3px",
                                }}
                                onClick={handelDeleteClick}
                            >
                                <DeleteIcon />
                            </IconButton>

                            <IconButton
                                className="icon-btn"
                                sx={{
                                    background: "white",
                                    color: "#1769aa",
                                    border: "solid #1769aa 3px",
                                }}
                                onClick={handelUpdateClick}
                            >
                                <EditIcon />
                            </IconButton>
                        </Grid>
                    </Grid>
                </CardContent>
                <CardActions></CardActions>
            </Card>
        </div>
    );

}