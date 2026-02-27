import { AppBar, Button, Toolbar } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const NavigationHeader = () => {
    const navigate = useNavigate();

    return (
        <AppBar position="static" sx={{ backgroundColor: "black" }}>
            <Toolbar>
                <Button onClick={() => navigate("/Pets")} variant="outlined" sx={{ color: "white" }}>
                    Pets
                </Button>

                <Button onClick={() => navigate("/Vets")} variant="outlined" sx={{ color: "white" }}>
                    Vets
                </Button>

                <Button onClick={() => navigate("/Owners")} variant="outlined" sx={{ color: "white" }}>
                    Owners
                </Button>

                <Button onClick={() => navigate("/Appointments")} variant="outlined" sx={{ color: "white" }}>
                    Appointments
                </Button>
            </Toolbar>
        </AppBar>
    );
};

export default NavigationHeader;