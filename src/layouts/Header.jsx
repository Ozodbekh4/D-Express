import Search from '../assets/img/search.png'
import Human from '../assets/img/human.png'
import Button from '../components/Button'
import Navbar from '../components/Navbar'
import '../scss/Header/Header.scss'

function Header() {
	return (
		<header className='header'>
			<Navbar />

			<div className='header-content'>
				<h1>We can get your Drug <br /> Prescriptions to You</h1>
				<p>We have all the drugs your doctor prescribed for your health <br /> and what’s more, we can get it to you.</p>

				<div className="btns">
					<Button text="Ikeja" />
					<Button text="VI" />
					<Button text="Lekki" />
					<Button text="Ajah" />

				</div>

				<div className="inp">
					<img src={Search} alt="" />
					<input className='inp-1' type="search" placeholder='Seach for drugs in our store' />
					<button className='btn-1'>Find drug</button>
				</div>
			</div>

			<div className="doc-img">
				<img src={Human} alt="" />
			</div>

		</header>
	)
}

export default Header
