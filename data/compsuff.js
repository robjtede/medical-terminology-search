const tsv = `–ectasia, –ectasis	compound suffix form	dilation, enlargement
–ectomy	compound suffix form	surgical excision; removal of all (total excision) or part (partial excision) of an organ
–gen*	compound suffix form	substance that produces (something)
–genesis	compound suffix form	formation, origin
–genic	compound suffix form	causing, producing, caused
–genous	compound suffix form	by, produced by or in
–gram	compound suffix form	a record of the activity of an organ (often an x–ray)
–graph	compound suffix form	an instrument for recording the activity of an organ
–graphy	compound suffix form	(1) the recording of the activity of an organ (usually by x–ray examination)
–lysis	compound suffix form	dissolution, reduction, decomposition, disintegration
–lytic	compound suffix form	pertaining to dissolution or decomposition, disintegration
–pathy	compound suffix form	disease
–ptosis	compound suffix form	dropping, sagging, prolapse (of an organ or part)
–rrhagia	compound suffix form	profuse discharge, hemorrhage
–rrhea	compound suffix form	profuse discharge, excessive secretion
–rrhexis	compound suffix form	bursting (of tissues), rupture
–scope	compound suffix form	an instrument for examining
–scopy	compound suffix form	examination
–tome	compound suffix form	a surgical instrument for cutting
–tomy	compound suffix form	surgical incision`

export function parse(data, headers) {
  const reDashless = /[-,()]/

  return data.split('\n').reduce((results, row) => {
    const fields = row.split('\t').reduce((result, val, idx) => {
      return Object.assign({}, result, { [headers[idx]]: val })
    }, {})

    fields.type = 'compsuff'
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
