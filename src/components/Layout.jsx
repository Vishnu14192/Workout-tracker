
export default function Layout(props){
    const {children} = props
    const header = (
        <header>
            <h1 className="text-gradient">The Brogram</h1>
            <p><strong>The 30 Simple Workouts Program</strong></p>
        </header>
    )

    const footer = (
        <footer>
            <p>Built by <a href="https://github.com/vishnu14192/" target="_blank">Vishnu</a><br />Styled with <a href="/" target="_blank">FantaCSS</a></p>
        </footer>
    )
    return (
        <>
            {header}
            {children}
            {footer}
        </>
    )
}