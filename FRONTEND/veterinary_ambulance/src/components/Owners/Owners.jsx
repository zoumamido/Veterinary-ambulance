import { getOwners } from '../../services/ownerServices';
import { useEffect, useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import OwnerModal from './OwnerModal';
import { Button } from '@mui/material';
import { deleteOwner } from '../../services/ownerServices';

const Owners = () => {
    const [owners, setOwners] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedOwner, setSelectedOwner] = useState({});

    // ✅ reusable fetch function
    const fetchOwners = async () => {
        try {
            const data = await getOwners();
            setOwners(data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchOwners();
    }, []);

    const handleDelete = async (ownerID) => {
        try {
            const success = await deleteOwner(ownerID); 
            if (success) {
                fetchOwners(); // Refresh the list after deletion
            } else {
                console.error("Failed to delete owner");
            }
        } catch (error) {
            console.error("Error deleting owner:", error);
        }
    };
    const columns = [
        { field: 'id', headerName: 'ID', width: 150 },
        { field: 'name', headerName: 'Name', width: 150 },
        { field: 'phone', headerName: 'Phone', width: 150 },
        {
            field: 'actions', headerName: 'Actions', width: 300, renderCell: (params) => (
                <>
                    <Button
                        variant="contained"
                        size="small"
                        onClick={() => {
                            setSelectedOwner(params.row);
                            setIsModalOpen(true);
                        }}
                    >
                        Edit
                    </Button>
                    <Button
                        variant="contained"
                        size="small"
                        color="error"
                        onClick={() => {
                            handleDelete(params.row.id); // Call the delete handler     
                        }}
                    >
                        Delete
                    </Button>
                </>
            )
        }
    ];

    const createOwner = () => {
        setSelectedOwner({});
        setIsModalOpen(true);
    };

    return (
        <>
            <h1>Owners list</h1>

            <Button
                onClick={createOwner}
                variant="contained"
                sx={{ marginBottom: 2 }}
            >
                Add Owner
            </Button>

            <DataGrid rows={owners} columns={columns} />

            <OwnerModal
                modalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen}
                selectedOwner={selectedOwner}
                refreshOwners={fetchOwners}
            />
        </>
    );
};

export default Owners;