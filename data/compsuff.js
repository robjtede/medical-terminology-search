const tsv = `-ectasia, -ectasis	compound suffix form	dilation, enlargement
-ectomy	compound suffix form	surgical excision; removal of all (total excision) or part (partial excision) of an organ
-gen*	compound suffix form	substance that produces (something)
-genesis	compound suffix form	formation, origin
-genic	compound suffix form	causing, producing, caused
-genous	compound suffix form	by, produced by or in
-gram	compound suffix form	a record of the activity of an organ (often an x-ray)
-graph	compound suffix form	an instrument for recording the activity of an organ
-graphy	compound suffix form	(1) the recording of the activity of an organ (usually by x-ray examination)
-lysis	compound suffix form	dissolution, reduction, decomposition, disintegration
-lytic	compound suffix form	pertaining to dissolution or decomposition, disintegration
-pathy	compound suffix form	disease
-ptosis	compound suffix form	dropping, sagging, prolapse (of an organ or part)
-rrhagia	compound suffix form	profuse discharge, hemorrhage
-rrhea	compound suffix form	profuse discharge, excessive secretion
-rrhexis	compound suffix form	bursting (of tissues), rupture
-scope	compound suffix form	an instrument for examining
-scopy	compound suffix form	examination
-tome	compound suffix form	a surgical instrument for cutting
-tomy	compound suffix form	surgical incision
-emphraxis	compound suffix form	from -phrac and -sis`

export function parse(data, headers) {
  const reDashless = /[-,()*]/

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

// 'term',
// 'exceptions',
// 'pos',
// 'definition',
// 'foreign',
// 'chapter',

export const schema = ['term', 'pos', 'definition']
export const data = parse(tsv, schema)
