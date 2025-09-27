import { useRequest } from 'core/hooks/useRequest.hook'
import { useCallback } from 'react'
import type { CharacterDetails, DragonBallResponse } from '../types/dragonBall.type'
import type { GeneralResponse } from 'core/types/request.type'
import { API_URLS } from 'core/constants/apis'

type UseDragonBallService = {
  getCharacters: () => Promise<GeneralResponse<DragonBallResponse>>
  getCharacterById: (id: string) => Promise<GeneralResponse<CharacterDetails>>
}

export const useDragonBallService = (): UseDragonBallService => {
  const { GET } = useRequest()

  const getCharacters = useCallback(async (): Promise<GeneralResponse<DragonBallResponse>> => {
    const response = await GET<DragonBallResponse>(`${API_URLS.dragonBallApi}/characters`)
    console.log('response', response)
    if (response instanceof Error || 'statusCode' in response) return { error: response }
    return { data: response }
  }, [GET])

  const getCharacterById = useCallback(
    async (id: string): Promise<GeneralResponse<CharacterDetails>> => {
      const response = await GET<CharacterDetails>(`${API_URLS.dragonBallApi}/characters/${id}`)
      console.log('response', response)
      if (response instanceof Error || 'statusCode' in response) return { error: response }
      return { data: response }
    },
    [GET],
  )

  return {
    getCharacters,
    getCharacterById,
  }
}
