import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";
import IconButton from "@mui/material/IconButton";
import { useContext, useState } from "react";
import { TodosContext } from "./TodosContext";
import { ToastContext, useToast } from "./ToastContext";

//Dialog

export default function Todo({ todo, showDelete, showUpdate }) {
  const [updatedTodo, setUpdatedTodo] = useState({
    title: todo.title,
    details: todo.details,
  });

  const { todos, setTodos } = useContext(TodosContext);
  const { showHideToast } = useToast();

  //--------functions---------------
  function handleDeleteClick() {
    showDelete(todo);
  }

  function handleUpdateClick() {
    showUpdate(todo);
  }

  function handleCheckClick() {
    const updatedTodos = todos.map((t) => {
      if (t.id === todo.id) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    showHideToast("Done Successfully");
  }

  //---------functions---------------

  return (
    <>
      <Card
        className="todoCard"
        sx={{
          minWidth: 275,
          background: "#DE998E",
          marginTop: 5,
          color: "white",
          fontFamily: "num2",
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid
              item
              xs={4}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              {/*Update Button */}
              <IconButton
                onClick={handleUpdateClick}
                className="iconButton"
                aria-label="delete"
                style={{
                  background: "white",
                  color: "#4a4cc3ff",
                  border: "solid #4a4cc3ff 3px ",
                }}
              >
                <EditIcon />
              </IconButton>
              {/*Update Button */}
              {/*------------------------------------------*/}
              {/*Delete Button */}
              <IconButton
                className="iconButton"
                aria-label="delete"
                style={{
                  background: "white",
                  color: "#b21717ff",
                  border: "solid #b21717ff 3px ",
                }}
                onClick={handleDeleteClick}
              >
                <DeleteOutlineIcon />
              </IconButton>
              {/*Delete Button */}
              {/*---------------------------------------------------- */}
              {/*check icon */}
              <IconButton
                onClick={() => {
                  handleCheckClick();
                }}
                className="iconButton"
                aria-label="delete"
                style={{
                  background: todo.isCompleted ? "#8bc34a" : "white",
                  color: todo.isCompleted ? "white" : "#8bc34a",
                  border: "solid #8bc34a 3px ",
                }}
              >
                <CheckIcon />
              </IconButton>
              {/*check icon */}
            </Grid>

            <Grid item xs={8}>
              <Typography
                variant="h4"
                sx={{
                  color: "black",
                  textAlign: "right",
                  marginTop: "15px",
                }}
              >
                {todo.title}
              </Typography>
              <Typography
                variant="h5"
                sx={{ color: "black", textAlign: "right" }}
              >
                {todo.details}
              </Typography>{" "}
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
