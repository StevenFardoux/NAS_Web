import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useFolders } from '../contexts/FolderContext';
import "../styles/Login.scss";
import CardFolder from '../components/CardFolder';

const Login: React.FC = () => {
    const { isAuthenticated } = useAuth();
    const { folders, folderParentId, loadFolders } = useFolders();
    
    // if (!isAuthenticated) {
    //     return <Navigate to="/" />;
    // }

    useEffect(() => {
        loadFolders(folderParentId)
    }, [folders]);

    return (
        <div>
            {folders.map((folder) => (
                <CardFolder folderName={folder.name}/>
            ))}
        </div>
    );
};


export default Login;