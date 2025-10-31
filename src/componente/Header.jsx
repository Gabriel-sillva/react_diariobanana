import estilo from './Header.module.css';

export function Header(){
    return(
        <header className={estilo.cabecalho}>
            <h1 className={estilo.yellow.red}>Diario de um Banana</h1>
        </header>
    )
}