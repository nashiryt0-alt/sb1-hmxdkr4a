import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { StripeProduct } from '../stripe-config'
import { createCheckoutSession } from '../lib/stripe'
import { useAuth } from '../lib/auth'
import { Alert, AlertDescription } from './ui/alert'

interface ProductCardProps {
  product: StripeProduct
}

export function ProductCard({ product }: ProductCardProps) {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handlePurchase = async () => {
    if (!user) {
      setError('Please log in to make a purchase')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const checkoutUrl = await createCheckoutSession(product.priceId, product.mode)
      window.location.href = checkoutUrl
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start checkout')
    } finally {
      setLoading(false)
    }
  }

  const formatPrice = (price: number, currencySymbol: string) => {
    return `${currencySymbol}${price.toFixed(2)}`
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="text-xl">{product.name}</CardTitle>
        <CardDescription className="text-lg font-semibold text-blue-600">
          {formatPrice(product.price, product.currencySymbol)}
          {product.mode === 'subscription' && '/month'}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-gray-600">{product.description}</p>
        {product.mode === 'subscription' && (
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800 font-medium">Monthly Subscription</p>
            <p className="text-xs text-blue-600">Cancel anytime</p>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex flex-col gap-3">
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <Button 
          onClick={handlePurchase} 
          disabled={loading}
          className="w-full"
        >
          {loading ? 'Processing...' : product.mode === 'subscription' ? 'Subscribe Now' : 'Buy Now'}
        </Button>
      </CardFooter>
    </Card>
  )
}