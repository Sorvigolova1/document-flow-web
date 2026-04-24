'use client'
import Input from '../Input/Input'
import Button from '../Button/Button'
import ModalWindow from '../ModalWindow/ModalWindow'
import styles from './Table.module.css'
import { useEffect, useState } from 'react'
import { useFetch } from '@/hooks/useFetch'

const Table = () => {
    const [value, setValue] = useState("")
    const [isModalOpen, setModalOpen] = useState(false);
    const [valid, setValid] = useState(true);
    const headNames: string[] = ["№ документа", "Название", "Автор"];
    const { data, error, loading, refetch } = useFetch();
    
    const closeModal = () => {
        setModalOpen(false);
    }
    
    if (loading) {
        return <div>Загрузка...</div>;
    }
    
    if (error) {
        return <div>Ошибка: {error.message}</div>;
    }

   
    console.log(value);
    
    return (
        <div className={styles.tableWrapper}>
            <div className={styles.searchContainer}>
                <Input value={value} onChange={e => setValue(e.target.value)}/>
                <Button>Найти</Button>
            </div>
            
            <div className={styles.tableContainer}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            {headNames.map(el => {
                                return (
                                    <th key={el} className={styles.th}>{el}</th>
                                )
                            })}
                        </tr>
                    </thead>
                    <tbody>
                        {data && data.map((item) => (
                 <tr
                  key={item.documentId} 
                  className={`${styles.tr} ${styles.valid}`}
                >
            {Object.values(item).map((value, index) => (
                <td key={index} className={styles.td}>
                    {value}
                </td>
            ))}
            
        </tr>
    ))}
                       
                    </tbody>
                </table>
            </div>
            
            <div className={styles.buttonsContainer}>
                <Button onClick={() => setModalOpen(true)}>ЗАГРУЗКА</Button>
                <Button>ЗАГРУЗКА НОВОЙ ВЕРСИИ</Button>
                <Button>ПРОСМОТР</Button>
                <Button>СНЯТЬ С УЧЁТА</Button>
            </div>
            
            {isModalOpen && (
                <ModalWindow
                    onClose={closeModal}
                    onSuccess={refetch}
                />
            )}
        </div>
    )
}

export default Table;