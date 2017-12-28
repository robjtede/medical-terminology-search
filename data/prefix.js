const tsv = `a- (an- before a vowel or h)		prefix	not, without, lacking, deficient
ab- (a- rarely before certain consonants; abs- before c and t)		prefix	away from
ad- (ac- before c; af- before f; ag- before g; al- before l; an- before n; ap- before p; as- before s; a- before sp; at before t)		prefix	to, toward
ambi-		prefix	both
amphi-, ampho-		prefix	on both sides, around, both
ana-		prefix	up, back, against
ante-		prefix	before, forward
anti- (ant- often before a vowel or h; hyphenated before i)		prefix	against, opposed to, preventing, relieving
apo-		prefix	away from
bi- (bin-, bis-)		prefix	two, twice, double, both
cata- (cat- before a vowel or h)		prefix	downward; disordered
circum-		prefix	around
con- (co- before h; col- before l; com- before e, m, and p; cor- before r)		prefix	together, with; thoroughly, very
contra-		prefix	against, opposite
de-		prefix	down, away from, absent
di- (rarely dis-)		prefix	two, twice, double
dia- (di- before a vowel)		prefix	through, across, apart
dis- (di- before g, v, and usually before l; dif- before f )		prefix	apart, away
dys-		prefix	difficult, painful, defective, abnormal
ec- (ex- before a vowel)		prefix	out of, away from
ecto- (ect- often before a vowel)		prefix	outside of
en- (em- before b, m, and p)		prefix	in, into, within
endo-, ento- (end-, ent- before a vowel)		prefix	within
epi- (ep- before a vowel or h)		prefix	upon, over, above
eso-		prefix	within, inner, inward
eu-		prefix	good, normal, healthy
ex- (e- before certain consonants; ef- before f )		prefix	out of, away from
exo-		prefix	outside, from the outside, toward the outside
extra- (rarely extro-)		prefix	on the outside, beyond
hemi-		prefix	half, partial; (often) one side of the body
heter-, hetero-		prefix	different, other, relationship to another
homo-, homeo-		prefix	same, likeness
hyper-		prefix	over, above, excessive, beyond normal
hypo- (hyp- before a vowel or h)		prefix	under, deficient, below normal
in- (il- before l; im- before b, m, and p; ir- before r)		prefix	in, into
in- (il- before l; im- before b, m, and p; ir- before r)		prefix	not
in- (il- before l; im- before b, m, and p; ir- before r)		prefix	very, thoroughly
infra-		prefix	beneath, below inter-: between
intra- (rarely intro-)		prefix	within
meta- (met- before a vowel or h)		prefix	change, transformation, after, behind
mono- (mon-before a vowel or h)		prefix	one, single
mult- (often multi-)		prefix	many, much, affecting many parts
non-		prefix	not
ob- (oc- before c; op- before p)		prefix	against, toward; very, thoroughly
para- (often par- before a vowel)		prefix	alongside, around, abnormal, beyond
per- (pel- before l)		prefix	through; very, thoroughly
peri-		prefix	around, surrounding
post-		prefix	after, following, behind
pre-		prefix	before, in front of
pro-		prefix	before
pro-		prefix	forward, in front
pros-, prosth-		prefix	in place of
re-		prefix	back, again
retro-		prefix	backward, in back, behind
se-		prefix	apart, away from
semi-		prefix	half
sub- (suf- before f; sup- before p)		prefix	under
super- (often supra-)		prefix	over, above; excess
trans-		prefix	across, through
syn- (sym- before b, p, and m; n assimilates or is dropped before l and s)		prefix	together, with, joined
ultra-		prefix	beyond, excess`

export function parse(data, headers) {
  const reDashless = /[-,()]/

  return data.split('\n').reduce((results, row) => {
    const fields = row.split('\t').reduce((result, val, idx) => {
      return Object.assign({}, result, { [headers[idx]]: val })
    }, {})

    fields.type = 'prefix'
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

export const schema = ['term', 'exceptions', 'pos', 'definition']
export const data = parse(tsv, schema)
