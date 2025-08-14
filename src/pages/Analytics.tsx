import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Modal } from '@/components/ui/modal'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { useAppContext } from '@/contexts/AppContext'
import { CreatorDetails } from '@/components/analytics/CreatorDetails'
import { CreatorAnalytics } from '@/components/analytics/CreatorAnalytics'
import { dashboardApi, CreatorEarning } from '@/services/api'

export function Analytics() {
  const { creatorId } = useParams<{ creatorId: string }>()
  const navigate = useNavigate()
  const { activeCreators, loading } = useAppContext()
  const [showCreatorModal, setShowCreatorModal] = useState(false)
  const [selectedCreator, setSelectedCreator] = useState<string>('')
  const [earnings, setEarnings] = useState<CreatorEarning[]>([])

  useEffect(() => {
    // Check if creator ID exists in URL params
    if (!creatorId && activeCreators.length > 0) {
      setShowCreatorModal(true)
    }
  }, [creatorId, activeCreators])

  useEffect(() => {
    const fetchCreatorEarnings = async () => {
      if (!creatorId) return
      
      try {
        const data = await dashboardApi.getCreatorEarnings(creatorId)
        setEarnings(data)
      } catch (err) {
        console.error('Failed to fetch creator earnings:', err)
      }
    }

    fetchCreatorEarnings()
  }, [creatorId])

  const handleCreatorSelect = (creatorId: string) => {
    setSelectedCreator(creatorId)
  }

  const handleContinue = () => {
    if (selectedCreator) {
      navigate(`/analytics/${selectedCreator}`)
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
          <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground">
          View detailed analytics and insights about your platform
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
              Please select a creator to view their analytics. This will help us provide you with relevant insights and data.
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
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">
          {creator 
            ? `View detailed analytics and insights for ${creator.title || 'this creator'}`
            : 'View detailed analytics and insights about your platform'
          }
        </p>
      </div>

      {creator && (
        <div className="space-y-6">
          <CreatorDetails 
            name={creator.title || ''} 
            url={creator.host || ''} 
            earnings={earnings}
          />
          <CreatorAnalytics host={creator.host} earnings={earnings} />
        </div>
      )}
    </div>
  )
}
