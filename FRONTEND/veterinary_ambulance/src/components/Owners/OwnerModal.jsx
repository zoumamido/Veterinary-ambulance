import { Modal, Box, Typography, TextField, Button } from '@mui/material';
import { createOwner, updateOwner } from '../../services/ownerServices';
import { useState, useEffect } from 'react';

const OwnerModal = ({ modalOpen, setIsModalOpen, selectedOwner, refreshOwners }) => {
    const isCreate = selectedOwner.id === undefined;
    const [ownerData, setOwnerData] = useState({
        name: "",
        phone: "",
    });

    useEffect(() => {
        setOwnerData({
            name: selectedOwner.name || "",
            phone: selectedOwner.phone || "",
        });
    }, [selectedOwner, setIsModalOpen]);

    const style = {
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: 500,
        height: 300,
        backgroundColor: 'white',
        p: 4,
        borderRadius: 2,
        boxShadow: 24,
    };

    return (
        <Modal open={modalOpen} onClose={() => setIsModalOpen(false)}>
            <Box sx={style}>
                <p>Test Modal</p>
                <Typography>{isCreate ? "Creating Owner" : "Updating Owner"}</Typography>
                <form>
                    <TextField
                        label="Name"
                        value={ownerData.name}
                        onChange={(e) => setOwnerData({ ...ownerData, name: e.target.value })}
                        fullWidth
                        margin="normal"
                    />
                    <TextField
                        label="Phone"
                        value={ownerData.phone}
                        onChange={(e) => setOwnerData({ ...ownerData, phone: e.target.value })}
                        fullWidth
                        margin="normal"
                    />
                    <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        sx={{ mt: 2, borderRadius: 2, px: 4, py: 1.2 }}
                        onClick={async (e) => {
                            e.preventDefault();

                            if (isCreate) {
                                await createOwner(ownerData);
                            } else {
                                await updateOwner(selectedOwner.id, ownerData);
                            }

                            await refreshOwners();   // ✅ auto update list
                            setIsModalOpen(false);
                        }}
                    >
                        Submit
                    </Button>
                </form>
            </Box>
        </Modal>
    )
}

export default OwnerModal;