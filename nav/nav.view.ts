namespace $.$$ {

	export class $app_mps_nav extends $.$app_mps_nav {

		@ $mol_mem
		cta_uri() {
			return this.contact() === 'korobeinikov'
				? 'tel:+74951287750'
				: 'https://t.me/mospromstroy_bot'
		}

		@ $mol_mem
		cta_title() {
			return this.contact() === 'korobeinikov'
				? 'Позвонить'
				: 'Написать в Telegram'
		}

		@ $mol_mem
		cta_hint() {
			return this.contact() === 'korobeinikov'
				? 'Владимир Коробейников'
				: '@mospromstroy_bot'
		}

	}

}
