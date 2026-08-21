// Mobile width
initAdaptiveViewport()

document.addEventListener('DOMContentLoaded', function() {
	// Header height
    const header = document.querySelector('header')

    if (header) {
        const headerHeight = header.getBoundingClientRect().height

        document.documentElement.style.setProperty('--header_height', `${headerHeight}px`)
    }


	// Smooth scrolling to anchor
	const scrollBtns = document.querySelectorAll('.scroll_btn')

	if (scrollBtns) {
		scrollBtns.forEach(element => {
			element.addEventListener('click', e => {
				e.preventDefault()

				let anchor = element.getAttribute('data-anchor')

				document.getElementById(anchor).scrollIntoView({
					behavior: 'smooth',
					block: 'start'
				}, 1000)
			})
		})
	}


	// Reviews slider
	const reviewsSliders = [],
		reviewsSlider = document.querySelectorAll('.reviews .swiper')

	reviewsSlider.forEach((el, i) => {
		el.classList.add('reviews_s' + i)

		let options = {
			loop: false,
			speed: 500,
			watchSlidesProgress: true,
			slideActiveClass: 'active',
			slideVisibleClass: 'visible',
			lazy: true,
			spaceBetween: getCssVar(el, '--spaceBetween'),
			slidesPerView: getCssVar(el, '--slidesPerView'),
			scrollbar: {
				el: '.swiper-scrollbar',
				draggable: true,
			},
		}

		reviewsSliders.push(new Swiper('.reviews_s' + i, options))
	})


	// Cases slider
	const casesSliders = [],
		casesSlider = document.querySelectorAll('.cases .swiper')

	casesSlider.forEach((el, i) => {
		el.classList.add('cases_s' + i)

		let options = {
			loop: false,
			speed: 500,
			watchSlidesProgress: true,
			slideActiveClass: 'active',
			slideVisibleClass: 'visible',
			lazy: true,
			spaceBetween: getCssVar(el, '--spaceBetween'),
			slidesPerView: getCssVar(el, '--slidesPerView'),
			scrollbar: {
				el: '.swiper-scrollbar',
				draggable: true,
			},
		}

		casesSliders.push(new Swiper('.cases_s' + i, options))
	})


	// Zoom images
	Fancybox.bind('.fancy_img', {
		Image: {
			zoom: false
		},
		Thumbs: {
			autoStart: false
		}
	})


	// Mob. menu
	$('.mob_menu_btn, .mob_menu .close_btn, .overlay').click((e) => {
		e.preventDefault()

		$('.mob_menu_btn').toggleClass('active')
		$('body').toggleClass('lock')
		$('.mob_menu, .overlay').toggleClass('show')
	})


	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add('animated')

					observer.unobserve(entry.target)
				}
			})
		},
		{
			threshold: 0.2,
		}
	)

	document.querySelectorAll('.animate').forEach((el) => observer.observe(el))
})