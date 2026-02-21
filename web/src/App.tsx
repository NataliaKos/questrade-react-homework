import Fab from '@mui/material/Fab'
import './App.css'
import AddIcon from '@mui/icons-material/Add';
import React from 'react';
import { Dialog, DialogTitle, DialogContent, TextField, DialogActions, Button, Snackbar } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Lotteries from './Lotteries';

const API_URL = import.meta.env.VITE_API_URL;

type Status = 'running' | 'finished';

interface Lottery {
  id: string;
  name: string;
  prize: string;
  type: string;
  status: Status;
}

interface LotteryFormValues {
  name: string;
  prize: string;
}

const lotteryValidationSchema = Yup.object().shape({
  name: Yup.string()
  .min(4, 'name must be at least 4 characters')
  .required('name must be at least 4 characters'),
  prize: Yup.string()
  .min(4, 'prize must be at least 4 characters')
  .required('prize must be at least 4 characters'),
});

const registerValidationSchema = Yup.object().shape({
  name: Yup.string()
  .min(3, 'name must be at least 3 characters')
  .required('name is required'),
});

const fabContainerStyle = {
  position: 'fixed' as const,
  bottom: 24,
  right: 24,
  display: 'flex',
  gap: '12px',
  alignItems: 'center',
};

const dialogActionsStyle = {
  justifyContent: 'flex-start',
};

function App() {
  const [openAddLotteryModal, setOpenAddLotteryModal] = React.useState(false);
  const [openRegisterModal, setOpenRegisterModal] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [registerLoading, setRegisterLoading] = React.useState(false);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [snackbarMessage, setSnackbarMessage] = React.useState('');
  const [lotteries, setLotteries] = React.useState<Lottery[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [selectedLotteries, setSelectedLotteries] = React.useState<string[]>([]);

  React.useEffect(() => {
    fetchLotteries();
  }, []);

  function fetchLotteries() {
    setIsLoading(true);
    setError(null);
    
    fetch(`${API_URL}/lotteries`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch lotteries');
        }
        return response.json();
      })
      .then((data: Lottery[]) => {
        setLotteries(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching lotteries:', err);
        setError('Failed to load lotteries. Please try again.');
        setIsLoading(false);
      });
  }

  const handleClickOpenModal = () => {
    setOpenAddLotteryModal(true);
  };

  const handleCloseModal = () => {
    setOpenAddLotteryModal(false);
  };

  const handleClickOpenRegisterModal = () => {
    setOpenRegisterModal(true);
  };

  const handleCloseRegisterModal = () => {
    setOpenRegisterModal(false);
  };

  function handleSelectLottery(id: string) {
    if (selectedLotteries.includes(id)) {
      setSelectedLotteries(selectedLotteries.filter((lotteryId) => lotteryId !== id));
    } else {
      setSelectedLotteries([...selectedLotteries, id]);
    }
  }

  const registerFormik = useFormik({
    initialValues: {
      name: '',
    },
    validationSchema: registerValidationSchema,
    onSubmit: () => {
      setRegisterLoading(true);

      setTimeout(() => {
        setOpenRegisterModal(false);
        setSnackbarMessage('Registered to lotteries');
        setOpenSnackbar(true);
        registerFormik.resetForm();
        setSelectedLotteries([]);
        setRegisterLoading(false);
      }, 1000);
    },
  });

  const lotteryFormik = useFormik<LotteryFormValues>({
    initialValues: {
      name: '',
      prize: '',
    },
    validationSchema: lotteryValidationSchema,
    onSubmit: (values: LotteryFormValues) => {
      setLoading(true);
      fetch(`${API_URL}/lotteries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...values,
          type: 'simple',
        }),
      }).then((response) => {
        if (!response.ok) {
          throw new Error('Failed to add lottery');
        }
        return response.json();
      }).then((data) => {
        console.log(data);
        setSnackbarMessage('Lottery added successfully');
        setOpenSnackbar(true);
        lotteryFormik.resetForm();
        fetchLotteries();
      }).catch((error) => {
        console.error('Error adding lottery:', error);
      }).finally(() => {
        setLoading(false);
        setOpenAddLotteryModal(false);
      });
    },
  });

  return (
    <>
      <div style={{ padding: '0px 80px', maxWidth: '100%', margin: '0 auto' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 400, marginBottom: '32px', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          Lotteries <span style={{ fontSize: '24px' }}>⚅</span>
        </h1>

        <Lotteries
          lotteries={lotteries}
          isLoading={isLoading}
          error={error}
          selectedLotteries={selectedLotteries}
          onSelectLottery={handleSelectLottery}
        />
      </div>

      <div style={fabContainerStyle}>
        <Fab
          variant="extended"
          size="medium"
          color="default"
          onClick={handleClickOpenRegisterModal}
          disabled={selectedLotteries.length === 0}
        >
          Register
        </Fab>

        <Fab variant="extended" size="medium" color="primary" onClick={handleClickOpenModal}>
          <AddIcon sx={{ mr: 1 }} />
          Add Lottery
        </Fab>
      </div>

      <Dialog open={openAddLotteryModal} onClose={handleCloseModal}>
        <DialogTitle>Add a new lottery</DialogTitle>
        <DialogContent>
          <form id="add-lottery-form" onSubmit={lotteryFormik.handleSubmit}>
            <TextField
              margin="dense"
              id="name"
              name="name"
              label="Lottery name"
              type="text"
              fullWidth
              variant="standard"
              value={lotteryFormik.values.name}
              onChange={lotteryFormik.handleChange}
              onBlur={lotteryFormik.handleBlur}
              error={lotteryFormik.touched.name && Boolean(lotteryFormik.errors.name)}
              helperText={lotteryFormik.touched.name && lotteryFormik.errors.name}
            />

            <TextField
              margin="dense"
              id="prize"
              name="prize"
              label="Lottery prize"
              type="text"
              fullWidth
              variant="standard"
              value={lotteryFormik.values.prize}
              onChange={lotteryFormik.handleChange}
              onBlur={lotteryFormik.handleBlur}
              error={lotteryFormik.touched.prize && Boolean(lotteryFormik.errors.prize)}
              helperText={lotteryFormik.touched.prize && lotteryFormik.errors.prize}
            />
          </form>
        </DialogContent>
        <DialogActions sx={dialogActionsStyle}>
          <Button loading={loading} type="submit" form="add-lottery-form">
            Add
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openRegisterModal} onClose={handleCloseRegisterModal}>
        <DialogTitle>Register for a lottery</DialogTitle>
        <DialogContent>
          <form id="register-form" onSubmit={registerFormik.handleSubmit}>
            <TextField
              margin="dense"
              id="register-name"
              name="name"
              label="Enter your name"
              type="text"
              fullWidth
              variant="standard"
              value={registerFormik.values.name}
              onChange={registerFormik.handleChange}
              onBlur={registerFormik.handleBlur}
              error={registerFormik.touched.name && Boolean(registerFormik.errors.name)}
              helperText={registerFormik.touched.name && registerFormik.errors.name}
            />
          </form>
        </DialogContent>
        <DialogActions sx={dialogActionsStyle}>
          <Button loading={registerLoading} type="submit" form="register-form">
            Register
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={() => setOpenSnackbar(false)}
        message={snackbarMessage}
      />
    </>
  )
}

export default App
