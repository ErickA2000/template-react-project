import { useFetchData } from 'modules/databases/hooks/useFetchData.hook'
import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import './styles.css'

export const Detail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { characterDetail, fetchCharacterById } = useFetchData()

  useEffect(() => {
    if (id) {
      fetchCharacterById(id)
    }
  }, [id, fetchCharacterById])

  return (
    <div>
      <div className="header-detail">
        <button onClick={() => navigate(-1)}>Go Back</button>
        <h2>Database Detail Page</h2>
      </div>

      {!characterDetail && <p>No character details available</p>}
      {characterDetail && (
        <div>
          <h3>{characterDetail.name}</h3>
          <p>{characterDetail.description}</p>
        </div>
      )}
    </div>
  )
}
