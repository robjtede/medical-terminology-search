const tsv = `-a	forms abstract nouns: state, condition
-able	forms adjectives: capable of (being), able to
-ac (rare)	forms adjectives: pertaining to, located in
-ad	forms adverbs: indicates direction toward a part of the body: toward
-al	forms adjectives: pertaining to, located in
-an	forms adjectives: pertaining to, located in
-ant	forms adjectives translated with -ing added to the meaning of a verb; forms nouns meaning a person who or thing that does something
-ar	forms adjectives: pertaining to, located in
-arium	forms nouns: denotes a place for something: place for
-ary	forms adjectives: pertaining to
-ary	forms nouns: denotes a place for something: place for
-ase	forms names of enzymes
-asia, -asis (rare)	form abstract nouns: state, condition
-ate	forms names of chemical substances
-ate	forms adjectives: having the form of, possessing
-ation	forms nouns indicating an action or process: the act of (being), the result of (being), something that is
-ce	forms nouns: the act of (being), the state of (being)
-cle	forms diminutives: small
-culus, -cula, -culum	form diminutives: small
-cy	forms nouns: the act of (being), the state of (being)
-eal	forms adjectives: pertaining to, located in
-ean	forms adjectives: pertaining to, located in
-ellus, -ella, -ellum	form names of biological genera
-ellus, -ella, -ellum	form diminutives: small
-ema	forms abstract nouns: state, condition
-ent	forms adjectives translated with -ing added to the meaning of a verb; forms nouns that mean a person who or thing that does something
-esis	forms abstract nouns: state, condition, procedure
-etic	forms adjectives, often from nouns ending in -esis: pertaining to
-ia	forms abstract nouns. In many instances -ia appears in English as -y: state, condition
-ia	forms abstract nouns: state, condition
-iac (rare)	forms nouns: person afflicted with
-ian	forms nouns: indicates an expert in a certain field
-iasis	forms abstract nouns: disease, abnormal condition, abnormal presence of
-ible	forms adjectives: capable of (being)
-ic	forms adjectives: pertaining to, located in; many words ending in -ic have come to be used as nouns: drug, agent
-ic	forms adjectives: pertaining to
-ics, -tics	form nouns indicating a particular science or study: science or study of
-id	see -oid
-id	forms adjectives: pertaining to; in a state or condition of
-ide	forms names of chemical substances
-ient	forms adjectives translated with -ing added to the meaning of a verb; forms nouns that mean a person who or thing that does something
-il	forms diminutives: small
-ile	forms adjectives: pertaining to, capable of (being), like
-illus, -illa, -illum	form diminutives: small
-in, -ine	form names of substances
-ine	forms adjectives: pertaining to, located in
-ion	forms nouns: the act of
-ism	forms abstract nouns: state, condition, quality
-ismus	forms abstract nouns: state, condition; muscular spasm
-ist	forms nouns: a person interested in
-ite	forms names of chemical substances
-itic	forms adjectives: pertaining to; pertaining to inflammation; many words ending in
-itic have come to be used an nouns	drug, agent
-itides	plural of -itis: forms plural nouns: inflammation
-itis	forms nouns indicating an inflamed condition: inflammation
-ium (rarely -eum)	forms nouns: sometimes names a body region; membrane, connective tissue
-ive	forms adjectives: pertaining to
-ize	forms verbs: make, become, cause to be, subject to, engage in
-lent	forms adjectives: full of -ma: forms nouns: (often) abnormal or diseased condition; sometimes forms names of substances
-ment	forms nouns: agent or instrument
-oid, (rarely) -ode, -id	form both nouns and adjectives indicating a particular shape, form, or resemblance: resembling
-ole	forms diminutives: small
-olus, -ola, -olum	form diminutives: small
-oma	forms abstract nouns: usually tumor; occasionally disease
-one	forms names of chemical substances
-or	forms nouns: agent or instrument
-orium	forms nouns: place for (something)
-ory	forms adjectives: pertaining to
-ory	forms nouns: place for (something)
-ose	forms adjectives: full of, resembling; also used to form names of chemical substances
-osis	forms abstract nouns: abnormal or diseased condition
-otic	forms adjectives from nouns in -osis: pertaining to
-ous	forms adjectives: pertaining to, characterized by, full of
-sia	forms abstract nouns: state, condition
-sis	forms abstract nouns: state, condition
-ter	forms nouns: instrument, device
-tic	forms adjectives from nouns in -sis: pertaining to; many words ending in -tic have come to be used as nouns: drug, agent; person suffering from a certain disability
-tics	see -ics -ty: forms abstract nouns: state, condition
-ule	forms diminutives: small
-ulus, -ula, -ulum	form diminutives: small
-ure, -ura	form nouns: result of (an action)
-us	forms nouns: condition, person (sometimes a malformed fetus)
-y	forms abstract nouns: state, condition`

export function parse(data, headers) {
  const reDashless = /[-,()]/

  return data.split('\n').reduce((results, row) => {
    const fields = row.split('\t').reduce((result, val, idx) => {
      return Object.assign({}, result, { [headers[idx]]: val })
    }, {})

    fields.type = 'suffix'
    fields._search = fields.term.replace(reDashless, '')
    fields._copy = [fields.term.toLowerCase(), fields.definition]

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

  $button.addEventListener('click', ev => {
    $search.focus()
  })

  return [$result, $button]
}

// 'term',
// 'exceptions',
// 'pos',
// 'definition',
// 'foreign',
// 'chapter',

export const schema = ['term', 'definition']
export const data = parse(tsv, schema)
