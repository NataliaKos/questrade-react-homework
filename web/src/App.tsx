import Fab from '@mui/material/Fab'
import './App.css'
import AddIcon from '@mui/icons-material/Add';
import React from 'react';
import { Dialog, DialogTitle, DialogContent, TextField, DialogActions, Button } from '@mui/material';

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

  const handleClickOpenModal = () => {
    setOpenAddLotteryModal(true);
  };

  const handleCloseModal = () => {
    setOpenAddLotteryModal(false);
  };
  const handleAddLotterySubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    console.log(event);
  }

  return (
    <>
      <Fab variant="extended" size="small" color="primary" sx={fabStyle} onClick={handleClickOpenModal}>
        <AddIcon sx={{ mr: 1 }} />
        Add Lottery
      </Fab>

      <Dialog open={openAddLotteryModal} onClose={handleCloseModal}>
        <DialogTitle>Add a new lottery</DialogTitle>
        <DialogContent>
          <form onSubmit={handleAddLotterySubmit} id="add-lottery-form">
            <TextField
              autoFocus
              margin="dense"
              id="name"
              name="name"
              label="Lottery name"
              type="text"
              fullWidth
              variant="standard"
            />
            <TextField
              autoFocus
              margin="dense"
              id="prize"
              name="prize"
              label="Lottery prize"
              type="text"
              fullWidth
              variant="standard"
            />
          </form>
        </DialogContent>
        <DialogActions sx={dialogActionsStyle}>
          <Button type="submit" form="add-lottery-form">
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default App
