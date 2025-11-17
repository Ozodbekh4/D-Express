import '../scss/Content/Content.scss'
import Juhel from '../assets/img/juhel.png'
import Mzor from '../assets/img/mzor.png'
import Gsk from '../assets/img/gsk.png'
import Card1 from '../assets/img/card1.png'
import Card2 from '../assets/img/card2.png'
import Card3 from '../assets/img/card3.png'
import Dori from '../assets/img/DORI.png'
import Nuqta from '../assets/img/nuqta.png'


function Content() {
	return (
		<main>
			<h1>Our Affiliations</h1>
			<div className="line"></div>

			<div className="imgs">
				<img src={Juhel} alt="" />
				<img src={Mzor} alt="" />
				<img src={Gsk} alt="" />
			</div>

			<div className="benefits">
				<h1>Key Benefits</h1>
				<div className="line1"></div>

				<div className="card1">
					<div className="left">
						<h3>All your Medicine <br /> needs in one place</h3>

						<div className='ul'>
							<p>
								<svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path fill-rule="evenodd" clip-rule="evenodd" d="M6.4 12C9.93462 12 12.8 9.31371 12.8 6C12.8 4.44768 12.1712 3.03305 11.1394 1.96776L11.1535 1.95358C11.3488 1.75832 11.3488 1.44174 11.1535 1.24647C10.9583 1.05121 10.6417 1.05121 10.4464 1.24647L10.3868 1.30609C9.29317 0.488599 7.90745 0 6.4 0C2.86538 0 0 2.68629 0 6C0 7.55232 0.628806 8.96696 1.66065 10.0322L1.64643 10.0465C1.45116 10.2417 1.45116 10.5583 1.64643 10.7536C1.84169 10.9488 2.15827 10.9488 2.35353 10.7536L2.4132 10.6939C3.50683 11.5114 4.89255 12 6.4 12ZM2.4132 10.6939L11.1394 1.96776C10.9079 1.72883 10.6562 1.50748 10.3868 1.30609L1.66065 10.0322C1.89207 10.2712 2.14377 10.4925 2.4132 10.6939Z" fill="#0D3A91" />
								</svg>
								Search and find all kind of drugs
							</p>
							<p>
								<svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path fill-rule="evenodd" clip-rule="evenodd" d="M6.4 12C9.93462 12 12.8 9.31371 12.8 6C12.8 4.44768 12.1712 3.03305 11.1394 1.96776L11.1535 1.95358C11.3488 1.75832 11.3488 1.44174 11.1535 1.24647C10.9583 1.05121 10.6417 1.05121 10.4464 1.24647L10.3868 1.30609C9.29317 0.488599 7.90745 0 6.4 0C2.86538 0 0 2.68629 0 6C0 7.55232 0.628806 8.96696 1.66065 10.0322L1.64643 10.0465C1.45116 10.2417 1.45116 10.5583 1.64643 10.7536C1.84169 10.9488 2.15827 10.9488 2.35353 10.7536L2.4132 10.6939C3.50683 11.5114 4.89255 12 6.4 12ZM2.4132 10.6939L11.1394 1.96776C10.9079 1.72883 10.6562 1.50748 10.3868 1.30609L1.66065 10.0322C1.89207 10.2712 2.14377 10.4925 2.4132 10.6939Z" fill="#0D3A91" />
								</svg>
								We have drugs for soecial case treatments
							</p>
							<p>
								<svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path fill-rule="evenodd" clip-rule="evenodd" d="M6.4 12C9.93462 12 12.8 9.31371 12.8 6C12.8 4.44768 12.1712 3.03305 11.1394 1.96776L11.1535 1.95358C11.3488 1.75832 11.3488 1.44174 11.1535 1.24647C10.9583 1.05121 10.6417 1.05121 10.4464 1.24647L10.3868 1.30609C9.29317 0.488599 7.90745 0 6.4 0C2.86538 0 0 2.68629 0 6C0 7.55232 0.628806 8.96696 1.66065 10.0322L1.64643 10.0465C1.45116 10.2417 1.45116 10.5583 1.64643 10.7536C1.84169 10.9488 2.15827 10.9488 2.35353 10.7536L2.4132 10.6939C3.50683 11.5114 4.89255 12 6.4 12ZM2.4132 10.6939L11.1394 1.96776C10.9079 1.72883 10.6562 1.50748 10.3868 1.30609L1.66065 10.0322C1.89207 10.2712 2.14377 10.4925 2.4132 10.6939Z" fill="#0D3A91" />
								</svg>
								Get notified when your drug is available
							</p>
						</div>

						<button className='btn-1'>
							Get prescription
							<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M13 17L18 12L13 7" stroke="#1BC768" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
								<path d="M6 17L11 12L6 7" stroke="#1BC768" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
							</svg>
						</button>

					</div>
					<div className="right">
						<img src={Card1} alt="" />
					</div>
				</div>

				<div className="card2">
					<div className="right">
						<img src={Card2} alt="" />
					</div>

					<div className="left">
						<h3>Get your drugs at <br /> your doorstep</h3>

						<div className='ul'>
							<p>
								<svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path fill-rule="evenodd" clip-rule="evenodd" d="M6.4 12C9.93462 12 12.8 9.31371 12.8 6C12.8 4.44768 12.1712 3.03305 11.1394 1.96776L11.1535 1.95358C11.3488 1.75832 11.3488 1.44174 11.1535 1.24647C10.9583 1.05121 10.6417 1.05121 10.4464 1.24647L10.3868 1.30609C9.29317 0.488599 7.90745 0 6.4 0C2.86538 0 0 2.68629 0 6C0 7.55232 0.628806 8.96696 1.66065 10.0322L1.64643 10.0465C1.45116 10.2417 1.45116 10.5583 1.64643 10.7536C1.84169 10.9488 2.15827 10.9488 2.35353 10.7536L2.4132 10.6939C3.50683 11.5114 4.89255 12 6.4 12ZM2.4132 10.6939L11.1394 1.96776C10.9079 1.72883 10.6562 1.50748 10.3868 1.30609L1.66065 10.0322C1.89207 10.2712 2.14377 10.4925 2.4132 10.6939Z" fill="#0D3A91" />
								</svg>
								Get straigh delivery to your doorstep
							</p>
							<p>
								<svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path fill-rule="evenodd" clip-rule="evenodd" d="M6.4 12C9.93462 12 12.8 9.31371 12.8 6C12.8 4.44768 12.1712 3.03305 11.1394 1.96776L11.1535 1.95358C11.3488 1.75832 11.3488 1.44174 11.1535 1.24647C10.9583 1.05121 10.6417 1.05121 10.4464 1.24647L10.3868 1.30609C9.29317 0.488599 7.90745 0 6.4 0C2.86538 0 0 2.68629 0 6C0 7.55232 0.628806 8.96696 1.66065 10.0322L1.64643 10.0465C1.45116 10.2417 1.45116 10.5583 1.64643 10.7536C1.84169 10.9488 2.15827 10.9488 2.35353 10.7536L2.4132 10.6939C3.50683 11.5114 4.89255 12 6.4 12ZM2.4132 10.6939L11.1394 1.96776C10.9079 1.72883 10.6562 1.50748 10.3868 1.30609L1.66065 10.0322C1.89207 10.2712 2.14377 10.4925 2.4132 10.6939Z" fill="#0D3A91" />
								</svg>
								We deliver within 24hrs of request
							</p>
							<p>
								<svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path fill-rule="evenodd" clip-rule="evenodd" d="M6.4 12C9.93462 12 12.8 9.31371 12.8 6C12.8 4.44768 12.1712 3.03305 11.1394 1.96776L11.1535 1.95358C11.3488 1.75832 11.3488 1.44174 11.1535 1.24647C10.9583 1.05121 10.6417 1.05121 10.4464 1.24647L10.3868 1.30609C9.29317 0.488599 7.90745 0 6.4 0C2.86538 0 0 2.68629 0 6C0 7.55232 0.628806 8.96696 1.66065 10.0322L1.64643 10.0465C1.45116 10.2417 1.45116 10.5583 1.64643 10.7536C1.84169 10.9488 2.15827 10.9488 2.35353 10.7536L2.4132 10.6939C3.50683 11.5114 4.89255 12 6.4 12ZM2.4132 10.6939L11.1394 1.96776C10.9079 1.72883 10.6562 1.50748 10.3868 1.30609L1.66065 10.0322C1.89207 10.2712 2.14377 10.4925 2.4132 10.6939Z" fill="#0D3A91" />
								</svg>
								We guarantee speedily response
							</p>
						</div>

						<button className='btn-2'>
							Get prescription
							<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M13 17L18 12L13 7" stroke="#1BC768" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
								<path d="M6 17L11 12L6 7" stroke="#1BC768" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
							</svg>
						</button>
					</div>
				</div>

				<div className="card3">
					<div className="left">
						<h3>Set up your profile <br /> and get refill easily</h3>

						<div className='ul'>
							<p>
								<svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path fill-rule="evenodd" clip-rule="evenodd" d="M6.4 12C9.93462 12 12.8 9.31371 12.8 6C12.8 4.44768 12.1712 3.03305 11.1394 1.96776L11.1535 1.95358C11.3488 1.75832 11.3488 1.44174 11.1535 1.24647C10.9583 1.05121 10.6417 1.05121 10.4464 1.24647L10.3868 1.30609C9.29317 0.488599 7.90745 0 6.4 0C2.86538 0 0 2.68629 0 6C0 7.55232 0.628806 8.96696 1.66065 10.0322L1.64643 10.0465C1.45116 10.2417 1.45116 10.5583 1.64643 10.7536C1.84169 10.9488 2.15827 10.9488 2.35353 10.7536L2.4132 10.6939C3.50683 11.5114 4.89255 12 6.4 12ZM2.4132 10.6939L11.1394 1.96776C10.9079 1.72883 10.6562 1.50748 10.3868 1.30609L1.66065 10.0322C1.89207 10.2712 2.14377 10.4925 2.4132 10.6939Z" fill="#0D3A91" />
								</svg>
								When you are a member your refill is easier
							</p>
							<p>
								<svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path fill-rule="evenodd" clip-rule="evenodd" d="M6.4 12C9.93462 12 12.8 9.31371 12.8 6C12.8 4.44768 12.1712 3.03305 11.1394 1.96776L11.1535 1.95358C11.3488 1.75832 11.3488 1.44174 11.1535 1.24647C10.9583 1.05121 10.6417 1.05121 10.4464 1.24647L10.3868 1.30609C9.29317 0.488599 7.90745 0 6.4 0C2.86538 0 0 2.68629 0 6C0 7.55232 0.628806 8.96696 1.66065 10.0322L1.64643 10.0465C1.45116 10.2417 1.45116 10.5583 1.64643 10.7536C1.84169 10.9488 2.15827 10.9488 2.35353 10.7536L2.4132 10.6939C3.50683 11.5114 4.89255 12 6.4 12ZM2.4132 10.6939L11.1394 1.96776C10.9079 1.72883 10.6562 1.50748 10.3868 1.30609L1.66065 10.0322C1.89207 10.2712 2.14377 10.4925 2.4132 10.6939Z" fill="#0D3A91" />
								</svg>
								With one click your medicine is on it’s way
							</p>
							<p>
								<svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path fill-rule="evenodd" clip-rule="evenodd" d="M6.4 12C9.93462 12 12.8 9.31371 12.8 6C12.8 4.44768 12.1712 3.03305 11.1394 1.96776L11.1535 1.95358C11.3488 1.75832 11.3488 1.44174 11.1535 1.24647C10.9583 1.05121 10.6417 1.05121 10.4464 1.24647L10.3868 1.30609C9.29317 0.488599 7.90745 0 6.4 0C2.86538 0 0 2.68629 0 6C0 7.55232 0.628806 8.96696 1.66065 10.0322L1.64643 10.0465C1.45116 10.2417 1.45116 10.5583 1.64643 10.7536C1.84169 10.9488 2.15827 10.9488 2.35353 10.7536L2.4132 10.6939C3.50683 11.5114 4.89255 12 6.4 12ZM2.4132 10.6939L11.1394 1.96776C10.9079 1.72883 10.6562 1.50748 10.3868 1.30609L1.66065 10.0322C1.89207 10.2712 2.14377 10.4925 2.4132 10.6939Z" fill="#0D3A91" />
								</svg>
								Select a health care specialist
							</p>
						</div>

						<button className='btn-3'>
							Get prescription
							<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M13 17L18 12L13 7" stroke="#1BC768" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
								<path d="M6 17L11 12L6 7" stroke="#1BC768" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
							</svg>
						</button>

					</div>
					<div className="right">
						<img src={Card3} alt="" />
					</div>
				</div>

			</div>

			<div className="clients">
				<img className='img-1' src={Dori} alt="" />

				<div className="right">
					<h1>What Our Clients Say</h1>
					<div className="line2"></div>
					<p>“The ease of delivery is one that I depended <br /> on when I was bedriden and couldn’t even <br /> walk. Their services is awesome”</p>
					<h3>- Gerald Maldiliene</h3>
					<img className='img-2' src={Nuqta} alt="" />
				</div>
			</div>
		</main>
	)
}

export default Content
