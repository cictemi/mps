namespace $.$$ {

	export class $app_mps_foot extends $.$app_mps_foot {

		@ $mol_mem
		contact_uri() {
			return this.contact() === 'korobeinikov'
				? 'tel:+74951287750'
				: 'https://t.me/Sunandmoon201'
		}

		@ $mol_mem
		contact_title() {
			return this.contact() === 'korobeinikov'
				? '+7 (495) 128-77-50'
				: 'Написать в Telegram'
		}

		@ $mol_mem
		contact_hint() {
			return this.contact() === 'korobeinikov'
				? 'Владимир Коробейников'
				: 'Виталий Ротань'
		}

	}

}
