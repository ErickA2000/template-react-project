import { useGlobalContext } from 'core/hooks/useGlobalContext.hook'
import { useCallback, useState } from 'react'
import { useDragonBallService } from '../services/useDragonBall.service'
import type { Character, CharacterDetails } from '../types/dragonBall.type'

type UseFetchData = {
  characters: Character[]
  characterDetail?: CharacterDetails
  fetchCharacters: () => Promise<void>
  fetchCharacterById: (id: string) => Promise<void>
}

export const useFetchData = (): UseFetchData => {
  const { setOpenLoadingBackdrop, setShowSnackbar } = useGlobalContext()
  const { getCharacters, getCharacterById } = useDragonBallService()

  const [characters, setCharacters] = useState<Character[]>([])
  const [characterDetail, setCharacterDetail] = useState<CharacterDetails>()

  const fetchCharacters = useCallback(async () => {
    setOpenLoadingBackdrop(true)
    const res = await getCharacters()

    if (res.data) {
      setCharacters(res.data.items)
      setOpenLoadingBackdrop(false)
    } else {
      setOpenLoadingBackdrop(false)

      setShowSnackbar?.({ message: 'Error fetching characters', type: 'error' })
    }
  }, [getCharacters, setOpenLoadingBackdrop, setShowSnackbar])

  const fetchCharacterById = useCallback(
    async (id: string) => {
      setOpenLoadingBackdrop(true)
      const res = await getCharacterById(id)

      if (res.data) {
        setOpenLoadingBackdrop(false)
        setCharacterDetail(res.data)
      } else {
        setOpenLoadingBackdrop(false)

        setShowSnackbar?.({ message: 'Error fetching character', type: 'error' })
      }
    },
    [getCharacterById, setOpenLoadingBackdrop, setShowSnackbar],
  )

  return {
    characters,
    characterDetail,
    fetchCharacters,
    fetchCharacterById,
  }
}
