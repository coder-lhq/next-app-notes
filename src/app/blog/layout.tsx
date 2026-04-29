export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <header>Header</header>
            {children}
            <footer>Footer</footer>
        </div>
    )
}