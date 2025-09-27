import type { Affiliation, Gender } from '../enums/dragonBall.enum'

export type DragonBallResponse = {
  items: Character[]
  meta: Meta
  links: Links
}

export type Character = {
  id: number
  name: string
  ki: string
  maxKi: string
  race: string
  gender: Gender
  description: string
  image: string
  affiliation: Affiliation
  deletedAt: string | null
}

export type Links = {
  first: string
  previous: string
  next: string
  last: string
}

export type Meta = {
  totalItems: number
  itemCount: number
  itemsPerPage: number
  totalPages: number
  currentPage: number
}

type OriginPlanet = {
  id: number
  name: string
  isDestroyed: boolean
  description: string
  image: string
  deletedAt: null
}

type Transformation = {
  id: number
  name: string
  image: string
  ki: string
  deletedAt: string | null
}

export type CharacterDetails = Character & {
  originPlanet: OriginPlanet
  transformations: Transformation[]
}
