import Fab from '@mui/material/Fab'
import './App.css'
import AddIcon from '@mui/icons-material/Add';

const fabStyle = {
  position: 'absolute',
  bottom: 16,
  right: 16,
  padding: '0 16px 0 10px',
};

function App() {

  return (
    <Fab variant="extended" size="small" color="primary" sx={fabStyle}>
      <AddIcon sx={{ mr: 1 }} />
      Add Lottery
    </Fab>
  )
}

export default App
