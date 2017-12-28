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

const lib = []

function addToLib(lib, data) {
  Array.prototype.push.apply(lib, data)
}

addToLib(lib, stems.data)
addToLib(lib, prefixes.data)
addToLib(lib, suffixes.data)
addToLib(lib, compsuff.data)

console.log(lib)

const fuse = new Fuse(lib, {
  shouldSort: true,
  threshold: 0.5,
  location: 0,
  distance: 20,
  minMatchCharLength: 1,
  keys: ['_search']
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

function createResult(result) {
  const resultTypes = {
    prefix: result => {
      return prefixes.createResult(result)
    },

    suffix: result => {
      return suffixes.createResult(result)
    },

    compsuff: result => {
      return compsuff.createResult(result)
    },

    stem: result => {
      return stems.createResult(result)
    }
  }

  return resultTypes[result.type](result)
}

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
    const [$result, $button] = createResult(result)

    $results.appendChild($result)

    $button.addEventListener('click', ev => {
      $search.focus()
    })

    new Clipboard($button)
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
