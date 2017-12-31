const tsv = `-ectasia, -ectasis	compound suffix form	dilation, enlargement
-ectomy	compound suffix form	surgical excision; removal of all (total excision) or part (partial excision) of an organ
-gen	compound suffix form	substance that produces (something)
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
-emphraxis	compound suffix form	from -phrac and -sis
-plasty	compound suffix form	plastic or restorative surgery
-tropism	compound suffix form	the turning of living organisms toward (positive tropism) or away from (negative tropism) an external stimulus
-clast	compound suffix form	an instrument or device for breaking or crushing
-stat	compound suffix form	a device or agent for stopping the flow of something
-meter	compound suffix form	an instrument for measuring
-tome	compound suffix form	a device for cutting or excising
-logy, -logist	compound suffix form	study, science, the study or science of
-malacia	compound suffix form	the softening (of tissues) of
-sclerosis	compound suffix form	the hardening (of tissues) of
-stenosis	compound suffix form	the narrowing (of a part of the body)
-toxic	compound suffix form	poisonous (to an organ)
-toxin	compound suffix form	a substance poisonous to (a part of the body)
-logist	compound suffix form	one who specializes in a certain study or science`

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
