import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Modal } from '@/components/ui/modal'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { useAppContext } from '@/contexts/AppContext'
import { UserDetails } from '@/components/users/UserDetails'
import { UserList } from '@/components/users/UserList'
import { dashboardApi, MetadataResponse } from '@/services/api'

export function Users() {
  const { creatorId } = useParams<{ creatorId: string }>()
  const navigate = useNavigate()
  const { activeCreators, loading } = useAppContext()
  const [showCreatorModal, setShowCreatorModal] = useState(false)
  const [selectedCreator, setSelectedCreator] = useState<string>('')
  const [metadata, setMetadata] = useState<MetadataResponse | null>(null)

  useEffect(() => {
    // Check if creator ID exists in URL params
    if (!creatorId && activeCreators.length > 0) {
      setShowCreatorModal(true)
    }
  }, [creatorId, activeCreators])

  useEffect(() => {
    const fetchMetadata = async () => {
      if (!creatorId) return
      
      try {
        const data = await dashboardApi.getUsersMetadata(creatorId)
        setMetadata(data)
      } catch (err) {
        console.error('Failed to fetch users metadata:', err)
      }
    }

    fetchMetadata()
  }, [creatorId])

  const handleCreatorSelect = (creatorId: string) => {
    setSelectedCreator(creatorId)
  }

  const handleContinue = () => {
    if (selectedCreator) {
      navigate(`/users/${selectedCreator}`)
      setShowCreatorModal(false)
    }
  }

  const creatorOptions = activeCreators.map(creator => ({
    value: creator.creator,
    label: creator.title || creator.creator || `Creator ${creator._id.slice(-6)}`
  }))

  if (!creatorId) {
    return (
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Users</h1>
          <p className="text-muted-foreground">
            Manage user accounts and permissions across all creators
          </p>
        </div>

        {/* Creator Selection Modal */}
        <Modal
          isOpen={showCreatorModal}
          onClose={() => setShowCreatorModal(false)}
          title="Select a Creator"
        >
          <div className="space-y-4">
            <p className="text-gray-600">
              Please select a creator to manage their users. This will help you focus on specific creator's user base.
            </p>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Creator
              </label>
              <Select
                options={creatorOptions}
                value={selectedCreator}
                onChange={handleCreatorSelect}
                placeholder="Choose a creator..."
                disabled={loading}
              />
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowCreatorModal(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={handleContinue}
                disabled={!selectedCreator}
              >
                Continue
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    )
  }

  const creator = activeCreators.find(c => c.creator === creatorId);
  
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Users</h1>
        <p className="text-muted-foreground">
          {creator 
            ? `List all users for ${creator.title || 'this creator'}`
            : 'List all users across all creators'
          }
        </p>
      </div>

      {creator && metadata && (
        <div className="space-y-6">
          <UserDetails 
            name={creator.title || ''} 
            url={creator.host || ''} 
            metadata={metadata.metadata}
          />
          <UserList mangoes={metadata.mangoes} totalUsers={metadata.metadata.totalUsers} creatorId={creator.creator} />
        </div>
      )}
    </div>
  )
}
