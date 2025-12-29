import React, { useEffect, useState } from 'react'
import { getUserSubscription } from '../lib/stripe'
import { getProductByPriceId } from '../stripe-config'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Alert, AlertDescription } from './ui/alert'

interface Subscription {
  subscription_status: string
  price_id: string | null
  current_period_end: number | null
  cancel_at_period_end: boolean
}

export function SubscriptionStatus() {
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchSubscription() {
      try {
        const data = await getUserSubscription()
        setSubscription(data)
      } catch (error) {
        console.error('Error fetching subscription:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchSubscription()
  }, [])

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!subscription || subscription.subscription_status === 'not_started') {
    return (
      <Alert>
        <AlertDescription>
          You don't have an active subscription. Browse our plans to get started!
        </AlertDescription>
      </Alert>
    )
  }

  const product = subscription.price_id ? getProductByPriceId(subscription.price_id) : null
  const isActive = subscription.subscription_status === 'active'
  const periodEnd = subscription.current_period_end 
    ? new Date(subscription.current_period_end * 1000).toLocaleDateString()
    : null

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Current Subscription</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div>
            <span className="font-medium">Plan: </span>
            <span className="text-blue-600">{product?.name || 'Unknown Plan'}</span>
          </div>
          <div>
            <span className="font-medium">Status: </span>
            <span className={`capitalize ${isActive ? 'text-green-600' : 'text-yellow-600'}`}>
              {subscription.subscription_status.replace('_', ' ')}
            </span>
          </div>
          {periodEnd && (
            <div>
              <span className="font-medium">
                {subscription.cancel_at_period_end ? 'Expires: ' : 'Renews: '}
              </span>
              <span>{periodEnd}</span>
            </div>
          )}
          {subscription.cancel_at_period_end && (
            <Alert variant="warning">
              <AlertDescription>
                Your subscription will not renew and will end on {periodEnd}.
              </AlertDescription>
            </Alert>
          )}
        </div>
      </CardContent>
    </Card>
  )
}