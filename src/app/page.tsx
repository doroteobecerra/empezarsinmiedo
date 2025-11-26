import Image from "next/image";
import styles from "./page.module.css";
import { Button } from "@mui/material";
import Contacto from "@/components/Contacto";

export default function Home() {
  return (
    <>
    <h1>empezar sin miedo</h1>
    <Button variant="contained">Contained</Button>

    {/* seccion de contacto */}

    <Contacto></Contacto>
    </>
    
  );
}
