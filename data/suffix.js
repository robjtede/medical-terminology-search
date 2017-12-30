const tsv = `-a	noun forming suffix	state, condition, procedure, process
-able	adjective forming suffix	capable of (being), able to
-ac (rare)	adjective forming suffix	pertaining to, located in
-ad	adverb forming suffix	indicates direction toward a part of the body: toward
-al	adjective forming suffix	pertaining to, located in
-an	adjective forming suffix	pertaining to, located in
-ar	adjective forming suffix	pertaining to, located in
-arium	noun forming suffix	denotes a place for something: place for
-ary	adjective forming suffix	pertaining to
-ary	noun forming suffix	denotes a place for something: place for
-asia, -asis (rare)	noun forming suffix	state, condition, procedure, process
-ate	adjective forming suffix	having the form of, possessing
-ation	noun forming suffix 	indicating an action or process, the act of (being), the result of (being), something that is
-ce	noun forming suffix	the act of (being), the state of (being)
-cle	diminutive suffix	small
-culus, -cula, -culum	 diminutive suffix	small
-cy	noun forming suffix	the act of (being), the state of (being)
-eal	adjective forming suffix	pertaining to, located in
-ean	adjective forming suffix	pertaining to, located in
-ellus, -ella, -ellum	diminutive suffix	small
-ema	noun forming suffix	state, condition, procedure, process
-esis	noun forming suffix	state, condition, procedure
-etic	adjective forming suffix	pertaining to
-ia	noun forming suffix	state, condition, procedure, process
-ia	noun forming suffix	state, condition, procedure, process
-iac (rare)	noun forming suffix	person afflicted with
-ian	noun forming suffix	indicates an expert in a certain field
-iasis	noun forming suffix	disease, abnormal condition, abnormal presence of
-ible	adjective forming suffix	capable of (being)
-ic	adjective forming suffix	pertaining to, located in; many words ending in -ic have come to be used as nouns: drug, agent
-ic	adjective forming suffix	pertaining to
-ics, -tics	noun forming suffix	science or study of
-id	adjective forming suffix	pertaining to; in a state or condition of
-il	diminutive suffix	small
-ile	adjective forming suffix	pertaining to, capable of (being), like
-illus, -illa, -illum	diminutive suffix	small
-ine	adjective forming suffix	pertaining to, located in
-ion	noun forming suffix	the act of
-ism	noun forming suffix	state, condition, quality
-ismus	noun forming suffix	state, condition; muscular spasm
-ist	noun forming suffix	a person interested in
-itic	adjective forming suffix	pertaining to; pertaining to inflammation; many words ending in
-itides	plural noun forming suffix	inflammation, plural of -itis
-itis	noun forming suffix	  indicating an inflamed condition, inflammation
-ium (rarely -eum)	noun forming suffix	sometimes names a body region; membrane, connective tissue
-ive	adjective forming suffix	pertaining to
-ize	verb forming suffix	make, become, cause to be, subject to, engage in
-lent	adjective forming suffix	full of
-ma   noun forming suffix   (often) abnormal or diseased condition; sometimes forms names of substances
-ment	noun forming suffix	agent or instrument
-oid, (rarely) -ode, -id	adjective/noun forming suffix 	 indicating a particular shape, form, or resemblance, resembling
-ole	diminutive suffix	small
-olus, -ola, -olum	diminutive suffix	small
-oma	noun forming suffix	usually tumor; occasionally disease
-or	noun forming suffix	agent or instrument
-orium	noun forming suffix	place for (something)
-ory	adjective forming suffix	pertaining to
-ory	noun forming suffix	place for (something)
-ose	adjective forming suffix	full of, resembling; also used to form names of chemical substances
-osis	noun forming suffix	abnormal or diseased condition
-otic	adjective forming suffix	pertaining to
-ous	adjective forming suffix	pertaining to, characterized by, full of
-sia	noun forming suffix	state, condition, procedure, process
-sis	noun forming suffix	state, condition, procedure, process
-ter	noun forming suffix	instrument, device
-tic	adjective forming suffix	pertaining to; many words ending in -tic have come to be used as nouns: drug, agent; person suffering from a certain disability
-tics	noun forming suffix	 indicating a particular science or study, see -ics
-ty	noun forming suffix	state, condition, procedure, process
-ule	diminutive suffix	small
-ulus, -ula, -ulum	diminutive suffix	small
-ure, -ura	noun forming suffix	result of (an action)
-us	noun forming suffix	condition, person (sometimes a malformed fetus)
-y	noun forming suffix	state, condition, procedure, process
-ant	noun forming suffix	forms adjectives translated with -ing added to the meaning of a verb; forms nouns meaning a person who or thing that does something
-ase	noun forming suffix	forms names of enzymes
-ate	noun forming suffix	forms names of chemical substances
-ellus, -ella, -ellum	noun forming suffix	forms names of biological genera
-ent	adjective forming suffix	forms adjectives translated with -ing added to the meaning of a verb; forms nouns that mean a person who or thing that does something
-id		see -oid
-ide	noun forming suffix	forms names of chemical substances
-ient	adjective forming suffix	forms adjectives translated with -ing added to the meaning of a verb; forms nouns that mean a person who or thing that does something
-in, -ine	noun forming suffix	form names of substances
-ite	noun forming suffix	forms names of chemical substances
-itic	noun forming suffix	drug, agent
-one	noun forming suffix	forms names of chemical substances`

export function parse(data, headers) {
  const reDashless = /[-,()]/

  return data.split('\n').reduce((results, row) => {
    const fields = row.split('\t').reduce((result, val, idx) => {
      return Object.assign({}, result, { [headers[idx]]: val })
    }, {})

    fields.type = 'suffix'
    fields._search = fields.term.replace(reDashless, '')
    fields._copy = [fields.term.toLowerCase(), fields.pos, fields.definition]

    fields.copy = function(seperator) {
      return this._copy.join(seperator)
    }

    return [...results, fields]
  }, [])
}

// 'term',
// 'exceptions',
// 'pos',
// 'definition',
// 'foreign',
// 'chapter',

export const schema = ['term', 'pos', 'definition']
export const data = parse(tsv, schema)
