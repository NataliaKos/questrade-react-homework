import Fab from '@mui/material/Fab'
import './App.css'
import AddIcon from '@mui/icons-material/Add';
import React from 'react';
import { Dialog, DialogTitle, DialogContent, TextField, DialogActions, Button, Snackbar } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';

interface Lottery {
  name: string;
  prize: string;
}

const validationSchema = Yup.object().shape({
  name: Yup.string()
  .min(4, 'name must be at least 4 characters')
  .required('name must be at least 4 characters'),
  prize: Yup.string()
  .min(4, 'prize must be at least 4 characters')
  .required('prize must be at least 4 characters'),
});

const fabStyle = {
  position: 'absolute',
  bottom: 16,
  right: 16,
  padding: '0 16px 0 10px',
};

const dialogActionsStyle = {
  justifyContent: 'flex-start',
};

function App() {
  const [openAddLotteryModal, setOpenAddLotteryModal] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  React.useEffect(() => {
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timeout);
  });

  const handleClickOpenModal = () => {
    setOpenAddLotteryModal(true);
  };

  const handleCloseModal = () => {
    setOpenAddLotteryModal(false);
  };

  const formik = useFormik({
    initialValues: {
      name: '',
      prize: '',
    },
    validationSchema: validationSchema,
    onSubmit: (values: Lottery) => {
      setLoading(true);
      setOpenAddLotteryModal(false);
      setOpenSnackbar(true);
      console.log(values);
    },
  });

  return (
    <>
      <Fab variant="extended" size="small" color="primary" sx={fabStyle} onClick={handleClickOpenModal}>
        <AddIcon sx={{ mr: 1 }} />
        Add Lottery
      </Fab>

      <Dialog open={openAddLotteryModal} onClose={handleCloseModal}>
        <DialogTitle>Add a new lottery</DialogTitle>
        <DialogContent>
          <form id="add-lottery-form" onSubmit={formik.handleSubmit}>
            <TextField
              margin="dense"
              id="name"
              name="name"
              label="Lottery name"
              type="text"
              fullWidth
              variant="standard"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
            />

            <TextField
              margin="dense"
              id="prize"
              name="prize"
              label="Lottery prize"
              type="text"
              fullWidth
              variant="standard"
              value={formik.values.prize}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.prize && Boolean(formik.errors.prize)}
              helperText={formik.touched.prize && formik.errors.prize}
            />
          </form>
        </DialogContent>
        <DialogActions sx={dialogActionsStyle}>
          <Button loading={loading} type="submit" form="add-lottery-form">
            Add
          </Button>
        </DialogActions>
        <Snackbar
          open={openSnackbar}
          autoHideDuration={6000}
          message="Lottery added successfully"
        />
      </Dialog>
    </>
  )
}

export default App
