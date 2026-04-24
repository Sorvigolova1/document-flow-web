import { useState,ChangeEvent } from "react";
import Button from "../Button/Button";
import Input from "../Input/Input";
import { documentExport } from "@/types/docExport.types";
interface ModalWindowProps {
    onClose: () => void;
    onSuccess?: () => void | Promise<void>;
}
const ModalWindow = ({ onClose, onSuccess }:ModalWindowProps) => {
    const [document, setDocument] = useState<documentExport>({
        documentName: "",
        author: "",
        documentIntroNumber: "",
    });
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleInputChange = (field:keyof documentExport, value:string) => {
        setDocument(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const readFileWithEncoding = (file:File, targetEncoding:string = 'UTF-8'): Promise<number[]> => {
        return new Promise((resolve, reject) => {
            if (!file.name.toLowerCase().endsWith('.txt')) {
                reject(new Error('Пожалуйста, выберите файл с расширением .txt'));
                return;
            }

            const reader = new FileReader();
            reader.readAsArrayBuffer(file);
            reader.onload = (event:ProgressEvent<FileReader>) => {
                try {
                    const uint8Array = new Uint8Array(event.target?.result as ArrayBuffer);
                    const byteArray = Array.from(uint8Array);
                    resolve(byteArray);
                } catch (error) {
                    reject(error);
                }
            };
            
            reader.onerror = () => {
                reject(new Error('Ошибка при чтении файла'));
            };
            
        });
    };

    const handleFileChange = (e:ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);
        }
    };

    const sendDocument = async (doc:documentExport) => {
        if (!selectedFile) {
            alert('Пожалуйста, выберите файл для загрузки');
            return;
        }

        setIsLoading(true);

        try {
            const textArray = await readFileWithEncoding(selectedFile, 'UTF-8');
            
            const requestBody = { ...doc, content: textArray };

            const response = await fetch('http://localhost:8080/document-flow/api/documents', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json; charset=utf-8'
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error('Ошибка сервера:', response.status, errorText);
                throw new Error(`HTTP ${response.status}: ${errorText}`);
            }

            const contentType = response.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
                const result = await response.json();
                console.log('Документ создан:', result);
                
                setDocument({
                    documentName: "",
                    author: "",
                    documentIntroNumber: "",
                });
                setSelectedFile(null);
                
                if (onSuccess) {
                    await onSuccess();
                }
                
                onClose();
                return result;
            } else {
                const text = await response.text();
                console.error('Сервер вернул не JSON:', text);
                throw new Error('Сервер вернул не JSON ответ');
            }
        } catch (error) {
            console.error('Ошибка:', error);
            alert('Ошибка при отправке документа: ' + (error as Error).message);
        } finally {
            setIsLoading(false);
        }
    };

    function stopP(e:React.MouseEvent<HTMLDivElement>) {
        e.stopPropagation();
    }

    const modalOverlayStyles = {
        zIndex: 1000,
        position: 'fixed',
        top: '0px',
        left: '0px',
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.7)',
    };

    const windowStyles = {
        position: 'fixed',
        width: '500px',
        maxWidth: '90vw',
        maxHeight: '90vh',
        display: 'flex',
        left: '50%',
        borderRadius: '16px',
        top: '50%',
        background: 'white',
        alignItems: 'center',
        flexDirection: 'column',
        justifyContent: 'center',
        transform: 'translate(-50%,-50%)',
        border: '3px solid black',
        zIndex: 10000,
        padding: '30px',
        gap: '20px',
        overflowY: 'auto',
    };

    const titleStyle = {
        fontSize: '24px',
        fontWeight: 'bold',
        marginBottom: '10px',
        textAlign: 'center',
    };

    const fileInfoStyle = {
        fontSize: '12px',
        color: '#666',
        marginTop: '-10px',
        textAlign: 'center',
    };

    return (
        <div style={modalOverlayStyles} onClick={onClose}>
            <div style={windowStyles} onClick={stopP}>
                <div style={titleStyle}> Создание документа</div>
                
                <Input
                    labelName="НАЗВАНИЕ"
                    placeholder="Название документа"
                    value={document.documentName}
                    onChange={(e) => handleInputChange('documentName', e.target.value)}
                />
                
                <Input
                    labelName="АВТОР"
                    placeholder="Автор"
                    value={document.author}
                    onChange={(e) => handleInputChange('author', e.target.value)}
                />
                
                <Input
                    labelName="НОМЕР"
                    placeholder="Входящий номер документа"
                    value={document.documentIntroNumber}
                    onChange={(e) => handleInputChange('documentIntroNumber', e.target.value)}
                />
                
                <Input 
                    type="file" 
                    id="file" 
                    accept=".txt"
                    onChange={handleFileChange}
                    labelName="Загрузить .txt файл"
                    style={{
                padding: '10px 15px',
                backgroundColor: '#f5f5f5',
                border: '1px solid #ddd',
                borderRadius: '8px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: '0.2s',
                fontSize: '14px'
            }}
                />
                
                {selectedFile && (
                    <div style={fileInfoStyle}>
                         {selectedFile.name} ({(selectedFile.size / 1024).toFixed(2)} KB)
                    </div>
                )}
                
                <Button 
                    onClick={() => sendDocument(document)}
                    disabled={isLoading}
                >
                    {isLoading ? 'Загрузка...' : 'Загрузить документ'}
                </Button>
            </div>
        </div>
    );
};

export default ModalWindow;