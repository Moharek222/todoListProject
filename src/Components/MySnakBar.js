import Alert from '@mui/material/Alert';
import Snackbar from "@mui/material/Snackbar";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { Fragment} from "react";
export default function MySnakBar({open,message}) {
    const action = (
        <Fragment>
            <IconButton
                size="small"
                aria-label="close"
                color="inherit"
            >
                <CloseIcon fontSize="small" />
            </IconButton>
        </Fragment>
    );

    return (
        <div>
            <Snackbar
                open={open}
                autoHideDuration={6000}
                message="Note archived"
                action={action}>
                    <Alert
                    severity="success"
                    variant="filled"
                    >{message}</Alert>
                </Snackbar>
        </div>
    );
}


// import Button from '@mui/material/Button';
// import Snackbar from '@mui/material/Snackbar';
// import Alert from '@mui/material/Alert';
// import {useState } from "react";
// export default function MySnakbar() {
//     const [open, setOpen] = useState(true);

//     const handleClick = () => {
//         setOpen(true);
//     };

//     const handleClose = (event, reason) => {
//         if (reason === 'clickaway') {
//             return;
//         }

//         setOpen(false);
//     };

//     return (
//         <div>
//             <Snackbar open={open} autoHideDuration={2000} onClose={handleClose}>
//                 <Alert
//                     onClose={handleClose}
//                     severity="success"
//                     variant="filled"
//                     sx={{ width: '100%' }}
//                 >
//                     This is a success Alert inside a Snackbar!
//                 </Alert>
//             </Snackbar>
//         </div>
//     );
// }