import '../css/style.css'

import { readFileSync } from 'fs'

import { Observable, Subject } from 'rxjs'
import Fuse from 'fuse.js'
import Clipboard from 'clipboard'
import Keys from 'combokeys'
import bindGlobal from 'combokeys/plugins/global-bind'

// Read contents as a string
const prefixes = readFileSync('./data/prefix.txt', 'utf8')
const suffixes = readFileSync('./data/suffix.txt', 'utf8')
const stems = readFileSync('./data/stem.txt', 'utf8')

const lib = []

const reDashless = /[-,()]/

function addToLib(lib, tsv, type) {
  tsv.split('\n').forEach(line => {
    const [term, def] = line.split('\t')
    const dashless = term.replace(reDashless, '')

    lib.push({
      type,
      term,
      dashless,
      def
    })
  })
}

addToLib(lib, prefixes, 'prefix')
addToLib(lib, suffixes, 'suffix')
addToLib(lib, stems, 'stem')

const fuse = new Fuse(lib, {
  shouldSort: true,
  threshold: 0.5,
  location: 0,
  distance: 20,
  minMatchCharLength: 1,
  keys: ['dashless']
})

const $mainWrap = document.querySelector('.main')
const $search = document.querySelector('.search-input')
const $results = document.querySelector('.results')
const $radios = document.forms.filter.filter

$search.focus()

const keybinds$ = new Subject()
const search$ = Observable.fromEvent($search, 'input')
const filters$ = Array.from($radios)
  .map(input => Observable.fromEvent(input, 'change'))
  .reduce((acc, ev$) => Observable.merge(acc, ev$))

const changes$ = Observable.merge(filters$, search$, keybinds$)

changes$.subscribe(_ => {
  $search.focus()

  const filter = document.forms.filter.filter.value.replace('all', '')

  const results = fuse
    .search($search.value.trim())
    .filter(({ term }, i) => term && i < 50)
    .filter(({ type }) => (filter ? type === filter : true))

  $mainWrap.scrollTop = 0
  $results.innerHTML = ''

  results.forEach(result => {
    const $result = document.createElement('div')
    const $type = document.createElement('div')
    const $term = document.createElement('div')
    const $def = document.createElement('div')
    const $clipWrap = document.createElement('div')
    const $button = document.createElement('button')

    $type.textContent = result.type
    $term.textContent = result.term
    $def.textContent = result.def

    $button.textContent = '📋️ Copy Definition'
    $button.classList.add('clipboard')
    $button.dataset.clipboardText = result.def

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

    $results.appendChild($result)

    new Clipboard($button)

    $button.addEventListener('click', ev => {
      $search.focus()
    })
  })
})

function setFilter(filter, e) {
  if (e) e.preventDefault()
  document.forms.filter.filter.value = filter
  keybinds$.next(e)
}

const keys = new Keys(document)
bindGlobal(keys)

keys.bindGlobal('mod+1', e => setFilter('all', e))
keys.bindGlobal('mod+2', e => setFilter('prefix', e))
keys.bindGlobal('mod+3', e => setFilter('suffix', e))
keys.bindGlobal('mod+4', e => setFilter('stem', e))
