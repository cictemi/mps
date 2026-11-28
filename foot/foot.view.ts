namespace $.$$ {

	export class $app_mps_foot extends $.$app_mps_foot {

		@ $mol_mem
		contact_uri() {
			return 'https://t.me/Sunandmoon201'
		}

		@ $mol_mem
		contact_title() {
			return 'Написать в Telegram'
		}

		@ $mol_mem
		contact_hint() {
			return this.contact() === 'korobeinikov'
				? 'Владимир Коробейников'
				: 'Виталий Ротань'
		}

	}

}
