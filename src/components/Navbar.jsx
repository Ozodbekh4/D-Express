import '../scss/components/Navbar.scss'
import Button from './Button'

function Navbar() {
	return (
		<nav className='navbar'>
			<h1>D-Express</h1>
			<ul>
				<li>
					<a href='#'>Refill Prescription</a>
				</li>
				<li>
					<a href='#'>Buy Medicine</a>
				</li>
				<li>
					<a href='#'>Contact a pharmacist</a>
				</li>
			</ul>
			<Button text='Sign In' />
		</nav>
	);
}

export default Navbar;
