import { useState } from 'react'

export default function Navbar() {
	const [theme, setTheme] = useState('light')

	const toggleTheme = () => {
		const newTheme = theme === 'light' ? 'dark' : 'light'
		setTheme(newTheme)
		if (newTheme === 'dark') {
			document.body.classList.add('dark')
		} else {
			document.body.classList.remove('dark')
		}
	}
	return (
		<header>
			<div className='logo'>Mon Portfolio</div>
			<button onClick={toggleTheme}>{theme === 'light' ? '🌙' : '☀️'}</button>
		</header>
	)
}
