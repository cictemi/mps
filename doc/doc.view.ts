namespace $.$$ {

	export class $app_mps_doc extends $.$app_mps_doc {

		@ $mol_mem
		page() {
			return $app_mps_content[ this.page_id() ]
		}

		@ $mol_mem
		blocks() {
			const page = this.page()
			if( !page ) return []
			return page.blocks.map( ( block, index ) => {
				const id = String( index )
				switch( block.kind ) {
					case 'hero': return this.Hero( id )
					case 'aside': return this.Aside( id )
					case 'text': return this.Text( id )
					case 'cards': return this.Cards( id )
					case 'steps': return this.Steps( id )
					case 'media': return this.Media( id )
					case 'cta': return this.Cta( id )
				}
			} )
		}

		@ $mol_mem_key
		block( id: string ) {
			return this.page().blocks[ Number( id ) ]
		}

		@ $mol_mem_key
		hero_crumb( id: string ) {
			const block = this.block( id )
			return block.kind === 'hero' ? ( block.crumb ?? '' ) : ''
		}

		@ $mol_mem_key
		hero_overline( id: string ) {
			const block = this.block( id )
			return block.kind === 'hero' ? ( block.overline ?? '' ) : ''
		}

		@ $mol_mem_key
		hero_title( id: string ) {
			const block = this.block( id )
			return block.kind === 'hero' ? block.title : ''
		}

		@ $mol_mem_key
		hero_lead( id: string ) {
			const block = this.block( id )
			return block.kind === 'hero' ? block.lead : ''
		}

		@ $mol_mem_key
		hero_actions( id: string ) {
			const block = this.block( id )
			if( block.kind !== 'hero' ) return []
			return ( block.actions ?? [] ).map( ( _, index ) => this.Action( `${ id }:${ index }` ) )
		}

		@ $mol_mem_key
		aside_label( id: string ) {
			const block = this.block( id )
			return block.kind === 'aside' ? block.label : ''
		}

		@ $mol_mem_key
		aside_title( id: string ) {
			const block = this.block( id )
			return block.kind === 'aside' ? block.title : ''
		}

		@ $mol_mem_key
		aside_note( id: string ) {
			const block = this.block( id )
			return block.kind === 'aside' ? block.note : ''
		}

		@ $mol_mem_key
		text_overline( id: string ) {
			const block = this.block( id )
			return block.kind === 'text' ? ( block.overline ?? '' ) : ''
		}

		@ $mol_mem_key
		text_title( id: string ) {
			const block = this.block( id )
			return block.kind === 'text' ? ( block.title ?? '' ) : ''
		}

		@ $mol_mem_key
		text_paragraphs( id: string ) {
			const block = this.block( id )
			if( block.kind !== 'text' ) return []
			return block.paragraphs.map( ( _, index ) => this.Para( `${ id }:${ index }` ) )
		}

		@ $mol_mem_key
		para_text( id: string ) {
			const [ block_id, index ] = id.split( ':' )
			const block = this.block( block_id )
			if( block.kind !== 'text' ) return ''
			return block.paragraphs[ Number( index ) ] ?? ''
		}

		@ $mol_mem_key
		cards_overline( id: string ) {
			const block = this.block( id )
			return block.kind === 'cards' ? ( block.overline ?? '' ) : ''
		}

		@ $mol_mem_key
		cards_title( id: string ) {
			const block = this.block( id )
			return block.kind === 'cards' ? ( block.title ?? '' ) : ''
		}

		@ $mol_mem_key
		cards_lead( id: string ) {
			const block = this.block( id )
			return block.kind === 'cards' ? ( block.lead ?? '' ) : ''
		}

		@ $mol_mem_key
		cards_items( id: string ) {
			const block = this.block( id )
			if( block.kind !== 'cards' ) return []
			return block.items.map( ( _, index ) => this.Card( `${ id }:${ index }` ) )
		}

		@ $mol_mem_key
		card( id: string ) {
			const [ block_id, index ] = id.split( ':' )
			const block = this.block( block_id )
			if( block.kind !== 'cards' ) return null
			return block.items[ Number( index ) ] ?? null
		}

		@ $mol_mem_key
		card_title( id: string ) {
			return this.card( id )?.title ?? ''
		}

		@ $mol_mem_key
		card_text( id: string ) {
			return this.card( id )?.text ?? ''
		}

		@ $mol_mem_key
		card_page( id: string ) {
			return this.card( id )?.page ?? ''
		}

		@ $mol_mem_key
		card_image( id: string ) {
			return this.card( id )?.image ?? ''
		}

		@ $mol_mem_key
		card_more( id: string ) {
			return this.card( id )?.more ?? ''
		}

		@ $mol_mem_key
		steps_overline( id: string ) {
			const block = this.block( id )
			return block.kind === 'steps' ? ( block.overline ?? '' ) : ''
		}

		@ $mol_mem_key
		steps_title( id: string ) {
			const block = this.block( id )
			return block.kind === 'steps' ? ( block.title ?? '' ) : ''
		}

		@ $mol_mem_key
		steps_items( id: string ) {
			const block = this.block( id )
			if( block.kind !== 'steps' ) return []
			return block.items.map( ( _, index ) => this.Step( `${ id }:${ index }` ) )
		}

		@ $mol_mem_key
		step( id: string ) {
			const [ block_id, index ] = id.split( ':' )
			const block = this.block( block_id )
			if( block.kind !== 'steps' ) return null
			return block.items[ Number( index ) ] ?? null
		}

		@ $mol_mem_key
		step_num( id: string ) {
			return this.step( id )?.num ?? ''
		}

		@ $mol_mem_key
		step_title( id: string ) {
			return this.step( id )?.title ?? ''
		}

		@ $mol_mem_key
		step_text( id: string ) {
			return this.step( id )?.text ?? ''
		}

		@ $mol_mem_key
		media_image( id: string ) {
			const block = this.block( id )
			return block.kind === 'media' ? block.image : ''
		}

		@ $mol_mem_key
		media_alt( id: string ) {
			const block = this.block( id )
			return block.kind === 'media' ? block.alt : ''
		}

		@ $mol_mem_key
		media_caption( id: string ) {
			const block = this.block( id )
			return block.kind === 'media' ? ( block.caption ?? '' ) : ''
		}

		@ $mol_mem_key
		cta_overline( id: string ) {
			const block = this.block( id )
			return block.kind === 'cta' ? ( block.overline ?? '' ) : ''
		}

		@ $mol_mem_key
		cta_title( id: string ) {
			const block = this.block( id )
			return block.kind === 'cta' ? block.title : ''
		}

		@ $mol_mem_key
		cta_text( id: string ) {
			const block = this.block( id )
			return block.kind === 'cta' ? block.text : ''
		}

		@ $mol_mem_key
		cta_actions( id: string ) {
			const block = this.block( id )
			if( block.kind !== 'cta' ) return []
			return ( block.actions ?? [] ).map( ( _, index ) => this.Action( `${ id }:${ index }` ) )
		}

		@ $mol_mem_key
		action( id: string ) {
			const [ block_id, index ] = id.split( ':' )
			const block = this.block( block_id )
			if( block.kind !== 'hero' && block.kind !== 'cta' ) return null
			return ( block.actions ?? [] )[ Number( index ) ] ?? null
		}

		@ $mol_mem_key
		action_title( id: string ) {
			return this.action( id )?.title ?? ''
		}

		@ $mol_mem_key
		action_page( id: string ) {
			return this.action( id )?.page ?? ''
		}

		@ $mol_mem_key
		action_uri( id: string ) {
			return this.action( id )?.uri ?? ''
		}

	}

	export class $app_mps_doc_action extends $.$app_mps_doc_action {

		@ $mol_mem
		arg() {
			const page = this.page()
			return page ? { page } : {}
		}

		@ $mol_mem
		uri() {
			const href = this.href()
			if( href ) return href
			if( this.page() ) return super.uri()
			return '#'
		}

		@ $mol_mem
		uri_toggle() {
			return this.uri()
		}

	}

	export class $app_mps_doc_card extends $.$app_mps_doc_card {

		@ $mol_mem
		arg() {
			const page = this.page()
			return page ? { page } : {}
		}

		@ $mol_mem
		image_uri() {
			const image = this.image()
			return image ? `./app/mps/assets/${ image }` : ''
		}

		@ $mol_mem
		uri() {
			if( this.page() ) return super.uri()
			return '#'
		}

		@ $mol_mem
		uri_toggle() {
			return this.uri()
		}

	}

	export class $app_mps_doc_media extends $.$app_mps_doc_media {

		@ $mol_mem
		image_uri() {
			const image = this.image()
			return image ? `./app/mps/assets/${ image }` : ''
		}

	}

}
