namespace $.$$ {

	export class $app_mps extends $.$app_mps {

		@ $mol_mem
		page() {
			return this.$.$mol_state_arg.value( 'page' ) ?? 'home'
		}

		@ $mol_mem
		contact() {
			const special = [
				'scanning',
				'concrete',
				'demolition',
				'fast-buildings',
			]
			if( special.includes( this.page() ) ) return 'korobeinikov'
			const doc = $app_mps_content[ this.page() ]
			return doc?.contact ?? 'rotan'
		}

		@ $mol_mem
		body() {
			switch( this.page() ) {
				case 'home': return [ this.Home() ]
				case 'directions': return [ this.Directions() ]
				case 'consortium': return [ this.Consortium() ]
				case 'contact': return [ this.Contact() ]
				default:
					if( $app_mps_content[ this.page() ] ) return [ this.Doc() ]
					return [ this.Home() ]
			}
		}

		auto() {
			if( this.$.$mol_state_arg.value( 'page' ) == null ) {
				this.$.$mol_state_arg.value( 'page', 'home' )
			}
			return super.auto()
		}

	}

}
