import '../css/style.css'

import { readFileSync } from 'fs'

import { Observable, Subject } from 'rxjs'
import Fuse from 'fuse.js'
import Clipboard from 'clipboard'
import Keys from 'combokeys'
import bindGlobal from 'combokeys/plugins/global-bind'

import * as stems from '../data/stem'
import * as prefixes from '../data/prefix'
import * as suffixes from '../data/suffix'
import * as compsuff from '../data/compsuff'

const db = []

function addToLib(lib, data) {
  Array.prototype.push.apply(lib, data)
}

addToLib(db, stems.data)
addToLib(db, prefixes.data)
addToLib(db, suffixes.data)
addToLib(db, compsuff.data)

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

function createResult(result) {
  const $result = document.createElement('div')
  const $type = document.createElement('div')
  const $term = document.createElement('div')
  const $def = document.createElement('div')
  const $pos = document.createElement('div')
  const $clipWrap = document.createElement('div')
  const $button = document.createElement('button')

  $type.textContent = result.type
  $term.textContent = result.term
  $def.textContent = result.definition
  $pos.textContent = result.pos

  $button.textContent = '📋️ Copy Definition'
  $button.classList.add('clipboard')
  $button.dataset.clipboardText = result.copy('\t\t')

  $result.classList.add('result')
  $type.classList.add('result-type')
  $term.classList.add('result-term')
  $def.classList.add('result-def')
  $pos.classList.add('result-pos')
  $clipWrap.classList.add('clipboard-wrap')

  $result.classList.add(`result-type-${result.type}`)

  $result.appendChild($type)
  $result.appendChild($term)
  $result.appendChild($def)
  $result.appendChild($pos)

  $clipWrap.appendChild($button)
  $result.appendChild($clipWrap)

  return [$result, $button]
}

changes$.subscribe(_ => {
  $search.focus()

  const filter = document.forms.filter.filter.value.replace('all', '')

  const lib = db.filter(({ type }) => (filter ? type === filter : true))

  const fuse = new Fuse(lib, {
    shouldSort: true,
    minMatchCharLength: 1,
    keys: ['_search']
  })

  const results = fuse
    .search($search.value.trim())
    .filter((result, i) => i < 50)

  $mainWrap.scrollTop = 0
  $results.innerHTML = ''

  results.forEach(result => {
    const [$result, $button] = createResult(result)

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
keys.bindGlobal('mod+4', e => setFilter('compsuff', e))
keys.bindGlobal('mod+5', e => setFilter('stem', e))
