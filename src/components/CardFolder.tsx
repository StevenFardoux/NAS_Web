import React, { useEffect, useState } from 'react';
import "./styles/CardFolder.scss";
import folderIcon from '../assets/folder-icon.svg';
import moreIcon from '../assets/more-icon.svg';

interface test {
    folderName: string;
};


const CardFolder: React.FC<test> = ({ folderName }) => {
    const [name, setName] = useState("");

    useEffect(() => {
        if (folderName) {
            setName(folderName);
        }
    }, [folderName]);

    return (
        <div>
            <img className='icon' src={folderIcon} width={24} height={24} alt="Icône de dossier" />
            <p>{name}</p>

            <button>
                <img className="more" src={moreIcon} width={24} height={24} alt="Icône de dossier" />
            </button>
           
        </div>
    );
};


export default CardFolder;