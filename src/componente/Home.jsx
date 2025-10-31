import estilo from './Home.module.css'
import foto from '../assets/paginaembranco.png';
export function Home(){
    return(
        <main className={estilo.fundo}>
            
            <section>
                <img className={estilo.img_fundo} src={foto}/>
            </section>
        </main>
    )
}