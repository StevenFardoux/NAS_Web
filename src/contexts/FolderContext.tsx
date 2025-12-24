import React, { createContext, useContext, useEffect, useState } from "react";
import { IFolder, IFolderCtx } from "../interfaces";
import { useAuth } from "./AuthContext";
import "../utils/other"

const FolderContext = createContext<IFolderCtx | undefined>(undefined);


export const FolderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [folders, setFolders] = useState<IFolder[]>([]);
    const [folderParentId, setFolderParentId] = useState<number>(0);
    const { user } = useAuth();

    useEffect(() => {
        loadFolders(0);
    }, [user]);


    const loadFolders = async (folderId: number): Promise<void> => {
        try {
            setFolderParentId(folderId);

            // const response = await axiosAgent.get<{ folders: IFolder[] }>(
            //     `folder/parent/${folderId}`
            // );
            // setFolders(response.data.folders);

            const folder: IFolder = {
                folderId: 1, 
                name: "Fardoux Steven",
                parentFolderId: 0,
                password: "",
                isPublic: true,
                ownerId: 1,
            };
            
            setFolders([folder])
        } catch (error : any) {
            throw new Error(error.response?.data?.message || "Erreur de chargement des dossiers");
        }
    };

    const createFolder = async (name: string, isPublic: boolean, parentFolderId: number = 0, password: string = ""): Promise<void> => {
        try {
            const response = await axiosAgent.post<{ message: string, folder: IFolder }>(
                "folder/create",
                { name, parentFolderId, password, isPublic }, 
            );
            loadFolders(parentFolderId);
        } catch (error: any) {
            throw new Error(error.response?.data?.message || "Erreur lors de la création du dossier");
        }
    };

    const updateFolder = async (name: string, password: string, isPublic: boolean, parentFolderId: number): Promise<void> => {
        try {
            const response = await axiosAgent.put<{ message: string, folder: IFolder }>(
                "folder/update",
                { name, password, isPublic },
            );
            loadFolders(parentFolderId);
        } catch (error: any) {
            throw new Error(error.response?.data?.message || "Erreur lors de la mise à jour");
        }
    };

    const deleteFolder = async (folderId: number, parentFolderId: number): Promise<void> => {
        try {
            const response = await axiosAgent.delete<{ message: string }>(
                `folder/${folderId}`,
            );
            loadFolders(parentFolderId);
        } catch (error: any) {
            throw new Error(error.response?.data?.message || "Erreur lors de la suppression du dossier");
        }
    };

    return (
        <FolderContext.Provider value={{ folders, folderParentId, loadFolders, createFolder, updateFolder, deleteFolder }}>
            { children }
        </FolderContext.Provider>
    );
};

export const useFolders = (): IFolderCtx => {
    const context = useContext(FolderContext);
    if (!context) {
        throw new Error("useFolders must be used within an AuthProvider")
    }
    return context;
};