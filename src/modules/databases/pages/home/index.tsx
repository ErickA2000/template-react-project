import { useFetchData } from 'modules/databases/hooks/useFetchData.hook'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './styles.css'

export const Home: React.FC = () => {
  const { characters, fetchCharacters } = useFetchData()
  const navigate = useNavigate()

  useEffect(() => {
    fetchCharacters()
  }, [fetchCharacters])

  return (
    <div>
      <h2>Databases Module</h2>
      <ul>
        {characters.map((character) => (
          <li key={character.id} className="list-item">
            <p>{character.name}</p>
            <button onClick={() => navigate(`/databases/detail/${character.id}`)} className="btn">
              View Details
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
