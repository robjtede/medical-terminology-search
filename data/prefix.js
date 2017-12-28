const tsv = `a- (an- before a vowel or h)	not, without, lacking, deficient
ab- (a- rarely before certain consonants; abs- before c and t)	away from
ad- (ac- before c; af- before f; ag- before g; al- before l; an- before n; ap- before p; as- before s; a- before sp; at before t)	to, toward
ambi-	both
amphi-, ampho-	on both sides, around, both
ana-	up, back, against
ante-	before, forward
anti- (ant- often before a vowel or h; hyphenated before i)	against, opposed to, preventing, relieving
apo-	away from
bi- (bin-, bis-)	two, twice, double, both
cata- (cat- before a vowel or h)	downward; disordered
circum-	around
con- (co- before h; col- before l; com- before e, m, and p; cor- before r)	together, with; thoroughly, very
contra-	against, opposite
de-	down, away from, absent
di- (rarely dis-)	two, twice, double
dia- (di- before a vowel)	through, across, apart
dis- (di- before g, v, and usually before l; dif- before f )	apart, away
dys-	difficult, painful, defective, abnormal
ec- (ex- before a vowel)	out of, away from
ecto- (ect- often before a vowel)	outside of
en- (em- before b, m, and p)	in, into, within
endo-, ento- (end-, ent- before a vowel)	within
epi- (ep- before a vowel or h)	upon, over, above
eso-	within, inner, inward
eu-	good, normal, healthy
ex- (e- before certain consonants; ef- before f )	out of, away from
exo-	outside, from the outside, toward the outside
extra- (rarely extro-)	on the outside, beyond
hemi-	half, partial; (often) one side of the body
heter-, hetero-	different, other, relationship to another
homo-, homeo-	same, likeness
hyper-	over, above, excessive, beyond normal
hypo- (hyp- before a vowel or h)	under, deficient, below normal
in- (il- before l; im- before b, m, and p; ir- before r)	in, into
in- (il- before l; im- before b, m, and p; ir- before r)	not
in- (il- before l; im- before b, m, and p; ir- before r)	very, thoroughly
infra-	beneath, below inter-: between
intra- (rarely intro-)	within
meta- (met- before a vowel or h)	change, transformation, after, behind
mono- (mon-before a vowel or h)	one, single
mult- (often multi-)	many, much, affecting many parts
non-	not
ob- (oc- before c; op- before p)	against, toward; very, thoroughly
para- (often par- before a vowel)	alongside, around, abnormal, beyond
per- (pel- before l)	through; very, thoroughly
peri-	around, surrounding
post-	after, following, behind
pre-	before, in front of
pro-	before
pro-	forward, in front
pros-, prosth-	in place of
re-	back, again
retro-	backward, in back, behind
se-	apart, away from
semi-	half
sub- (suf- before f; sup- before p)	under
super- (often supra-)	over, above; excess
trans-	across, through
syn- (sym- before b, p, and m; n assimilates or is dropped before l and s)	together, with, joined
ultra-	beyond, excess`

export function parse(data, headers) {
  const reDashless = /[-,()]/

  return data.split('\n').reduce((results, row) => {
    const fields = row.split('\t').reduce((result, val, idx) => {
      return Object.assign({}, result, { [headers[idx]]: val })
    }, {})

    fields.type = 'prefix'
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
