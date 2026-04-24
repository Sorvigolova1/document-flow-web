import {documentType}from '../types/doc.types'
import { useState,useEffect } from "react";
export const useFetch = () =>{
const api:string|undefined =  "http://localhost:8080/document-flow/api/documents";
const [data,setData] = useState<documentType[] | null>([]);
const [error,setError] = useState<Error|null>();
const [loading,setLoading] = useState<boolean>();
   const fetchDocuments = async () => {
        try {
            setLoading(true);
            setError(null);
            if(!api){
                throw new Error("API url не определена");
            }
            const response = await fetch(api);
            const data: documentType[] = await response.json();
            setData(data);
        } catch (error) {
            console.error('Ошибка загрузки:', error);
            setError(error as Error);
            setData(null);
        }
        finally{
            setLoading(false);
        }
    };

useEffect(()=>{
  fetchDocuments()

},[])


return {data,error,loading,refetch:fetchDocuments}
}
