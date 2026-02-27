export const getOwners = async () => {
    try {
        const response = await fetch("http://localhost:8000/clinic/owners");
        const parsedResponse = await response.json();
        return parsedResponse;
    }
    catch (error) {
        console.error(error);
        return null;
    }
}

export const createOwner = async (ownerData) => {
    try {
        const response = await fetch("http://localhost:8000/clinic/owners/create", 
            {
                method: "POST",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify(ownerData)
            }
        );
        const parsedResponse = await response.json();
        return parsedResponse;
    }
    catch (error) {
        console.error(error);
        return null;
    }
}

export const updateOwner = async (ownerID, ownerData) => {
    try {
        const response = await fetch(`http://localhost:8000/clinic/owners/update/${ownerID}`, 
            {
                method: "PATCH",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify(ownerData)
            }
        );
        const parsedResponse = await response.json();
        return parsedResponse;
    }
    catch (error) {
        console.error(error);
        return null;
    }
}

export const deleteOwner = async (ownerID) => {
    try {
        const response = await fetch(`http://localhost:8000/clinic/owners/delete/${ownerID}`, 
            {
                method: "DELETE",
            });
            return response.ok;
    }
    catch (error) {
        console.error(error);
        return null;
    }
}