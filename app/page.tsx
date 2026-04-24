import Image from "next/image";
import Table from "@/components/Table/Table";
import styles from './page.module.css'

export default function Home() {

  return (
<div className={styles.container}>
            <Table />
        </div>
    
  
  );
}
