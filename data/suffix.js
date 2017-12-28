const tsv = `-a	noun forming suffix	state, condition, procedure, process
-able	adjective forming suffix	capable of (being), able to
-ac (rare)	adjective forming suffix	pertaining to, located in
-ad	adverbs forming suffix	indicates direction toward a part of the body: toward
-al	adjective forming suffix	pertaining to, located in
-an	adjective forming suffix	pertaining to, located in
-ar	adjective forming suffix	pertaining to, located in
-arium	noun forming suffix	denotes a place for something: place for
-ary	adjective forming suffix	pertaining to
-ary	noun forming suffix	denotes a place for something: place for
-asia, -asis (rare)	form abstract nouns	state, condition, procedure, process
-ate	adjective forming suffix	having the form of, possessing
-ation	forms nouns indicating an action or process	the act of (being), the result of (being), something that is
-ce	noun forming suffix	the act of (being), the state of (being)
-cle	forms diminutives	small
-culus, -cula, -culum	form diminutives	small
-cy	noun forming suffix	the act of (being), the state of (being)
-eal	adjective forming suffix	pertaining to, located in
-ean	adjective forming suffix	pertaining to, located in
-ellus, -ella, -ellum	form diminutives	small
-ema	noun forming suffix	state, condition, procedure, process
-esis	noun forming suffix	state, condition, procedure
-etic	forms adjectives, often from nouns ending in -esis	pertaining to
-ia	forms abstract nouns. In many instances -ia appears in English as -y	state, condition, procedure, process
-ia	noun forming suffix	state, condition, procedure, process
-iac (rare)	noun forming suffix	person afflicted with
-ian	noun forming suffix	indicates an expert in a certain field
-iasis	noun forming suffix	disease, abnormal condition, abnormal presence of
-ible	adjective forming suffix	capable of (being)
-ic	adjective forming suffix	pertaining to, located in; many words ending in -ic have come to be used as nouns: drug, agent
-ic	adjective forming suffix	pertaining to
-ics, -tics	form nouns indicating a particular science or study	science or study of
-id	adjective forming suffix	pertaining to; in a state or condition of
-il	forms diminutives	small
-ile	adjective forming suffix	pertaining to, capable of (being), like
-illus, -illa, -illum	form diminutives	small
-ine	adjective forming suffix	pertaining to, located in
-ion	noun forming suffix	the act of
-ism	noun forming suffix	state, condition, quality
-ismus	noun forming suffix	state, condition; muscular spasm
-ist	noun forming suffix	a person interested in
-itic	adjective forming suffix	pertaining to; pertaining to inflammation; many words ending in
-itides	forms plural nouns	inflammation, plural of -itis
-itis	forms nouns indicating an inflamed condition	inflammation
-ium (rarely -eum)	noun forming suffix	sometimes names a body region; membrane, connective tissue
-ive	adjective forming suffix	pertaining to
-ize	forms verbs	make, become, cause to be, subject to, engage in
-lent	adjective forming suffix	full of -ma: forms nouns: (often) abnormal or diseased condition; sometimes forms names of substances
-ment	noun forming suffix	agent or instrument
-oid, (rarely) -ode, -id	form both nouns and adjectives indicating a particular shape, form, or resemblance	resembling
-ole	forms diminutives	small
-olus, -ola, -olum	form diminutives	small
-oma	noun forming suffix	usually tumor; occasionally disease
-or	noun forming suffix	agent or instrument
-orium	noun forming suffix	place for (something)
-ory	adjective forming suffix	pertaining to
-ory	noun forming suffix	place for (something)
-ose	adjective forming suffix	full of, resembling; also used to form names of chemical substances
-osis	noun forming suffix	abnormal or diseased condition
-otic	forms adjectives from nouns in -osis	pertaining to
-ous	adjective forming suffix	pertaining to, characterized by, full of
-sia	noun forming suffix	state, condition, procedure, process
-sis	noun forming suffix	state, condition, procedure, process
-ter	noun forming suffix	instrument, device
-tic	forms adjectives from nouns in -sis	pertaining to; many words ending in -tic have come to be used as nouns: drug, agent; person suffering from a certain disability
-tics	form nouns indicating a particular science or study	see -ics -ty
-ule	forms diminutives	small
-ulus, -ula, -ulum	form diminutives	small
-ure, -ura	form nouns	result of (an action)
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
-itic have come to be used an nouns	noun forming suffix	drug, agent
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

export function createResult(result) {
  const $result = document.createElement('div')
  const $type = document.createElement('div')
  const $term = document.createElement('div')
  const $def = document.createElement('div')
  const $clipWrap = document.createElement('div')
  const $button = document.createElement('button')

  $type.textContent = result.type
  $term.textContent = result.term
  $def.textContent = result.definition

  $button.textContent = '📋️ Copy Definition'
  $button.classList.add('clipboard')
  $button.dataset.clipboardText = result.copy('\t\t')

  $result.classList.add('result')
  $type.classList.add('result-type')
  $term.classList.add('result-term')
  $def.classList.add('result-def')
  $clipWrap.classList.add('clipboard-wrap')

  $result.classList.add(`result-type-${result.type}`)

  $result.appendChild($type)
  $result.appendChild($term)
  $result.appendChild($def)

  $clipWrap.appendChild($button)
  $result.appendChild($clipWrap)

  return [$result, $button]
}

// 'term',
// 'exceptions',
// 'pos',
// 'definition',
// 'foreign',
// 'chapter',

export const schema = ['term', 'pos', 'definition']
export const data = parse(tsv, schema)
