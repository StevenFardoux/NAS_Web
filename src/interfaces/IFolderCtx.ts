import { IFolder } from "./IFolder";

export interface IFolderCtx {
    folders: IFolder[]
    folderParentId: number
    loadFolders: (folderId: number) => Promise<void>;
    createFolder: (name: string, isPublic: boolean, parentFolderId: number, password: string) => Promise<void>;
    updateFolder: (name: string, password: string, isPublic: boolean, parentFolderId: number) => Promise<void>;
    deleteFolder: (folderId: number, parentFolderId: number) => Promise<void>;
}