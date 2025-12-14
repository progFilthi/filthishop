"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "motion/react"
import { Check, CreditCard, ArrowLeft, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

import { useCart } from "@/contexts/cart-context"
import { createOrder } from "@/lib/api/orders"

export default function CheckoutPage() {
  const { items, getSubtotal, getTax, getTotal, clearCart } = useCart()
  
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/v1/users/user-profile", {
           credentials: "include"
        })
        if (response.ok) {
           const data = await response.json()
           // Prefill form if empty
           setFormData(prev => ({
             ...prev,
             fullName: prev.fullName || data.name || "",
             email: prev.email || data.email || ""
           }))
        }
      } catch (e) {
        console.error("Failed to fetch user", e)
      }
    }
    fetchUser()
  }, [])

  const [step, setStep] = useState<"shipping" | "payment" | "review" | "success">("shipping")
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderId, setOrderId] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handlePlaceOrder = async () => {
    setIsProcessing(true)
    try {
      // Create shipping address object
      const shippingAddress = {
        fullName: formData.fullName,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        zipCode: formData.zipCode,
        country: formData.country,
        phone: "", // Optional
      }

      // Create order items
      const orderItems = items.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
      }))

      // Call API
      const order = await createOrder(orderItems, shippingAddress)
      setOrderId(order.id)
      clearCart()
      setStep("success")
    } catch (error) {
      console.error("Order placement failed:", error)
    } finally {
      setIsProcessing(false)
    }
  }

  if (items.length === 0 && step !== "success") {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <Button className="mt-4" asChild>
          <Link href="/products">Back to shopping</Link>
        </Button>
      </div>
    )
  }

  if (step === "success") {
    return (
      <div className="container mx-auto px-4 py-16 max-w-md text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center"
        >
          <div className="h-20 w-20 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mb-6">
            <Check className="h-10 w-10 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-6">
            Thank you for your purchase. Your order #{orderId} has been placed successfully.
          </p>
          <div className="flex flex-col gap-3 w-full">
            <Button asChild>
              <Link href="/dashboard/orders">View Order</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/">Continue Shopping</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Checkout</h1>
        <div className="flex items-center gap-2 mt-4 text-sm text-muted-foreground">
          <span className={step === "shipping" ? "font-semibold text-primary" : ""}>Shipping</span>
          <ArrowRight className="h-4 w-4" />
          <span className={step === "payment" ? "font-semibold text-primary" : ""}>Payment</span>
          <ArrowRight className="h-4 w-4" />
          <span className={step === "review" ? "font-semibold text-primary" : ""}>Review</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Form Area */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>
                {step === "shipping" && "Shipping Details"}
                {step === "payment" && "Payment Method"}
                {step === "review" && "Review Order"}
              </CardTitle>
              <CardDescription>
                {step === "shipping" && "Enter your delivery address"}
                {step === "payment" && "Choose how you want to pay"}
                {step === "review" && "Please verify your order details"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {step === "shipping" && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="123 Main St"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="New York"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        placeholder="NY"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="zipCode">Zip Code</Label>
                      <Input
                        id="zipCode"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        placeholder="10001"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="country">Country</Label>
                      <Input
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        placeholder="USA"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === "payment" && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="rounded-lg border p-4 bg-muted/50">
                    <p className="text-sm font-medium mb-2">Notice</p>
                    <p className="text-sm text-muted-foreground">
                      This is a demo store. No real payment processing will occur.
                      You can proceed without entering valid card details.
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-2 border p-4 rounded-md bg-accent/50">
                     <CreditCard className="h-5 w-5" />
                     <span className="font-medium">Credit / Debit Card</span>
                  </div>
                  
                  {/* Mock Card Form */}
                  <div className="space-y-4 pt-2">
                     <div className="space-y-2">
                        <Label>Card Number</Label>
                        <Input placeholder="0000 0000 0000 0000" disabled />
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                           <Label>Expiry Date</Label>
                           <Input placeholder="MM/YY" disabled />
                        </div>
                        <div className="space-y-2">
                           <Label>CVC</Label>
                           <Input placeholder="123" disabled />
                        </div>
                     </div>
                  </div>
                </motion.div>
              )}

              {step === "review" && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="font-semibold mb-2">Shipping Address</h3>
                    <div className="text-sm text-muted-foreground border p-3 rounded-md">
                      <p>{formData.fullName}</p>
                      <p>{formData.address}</p>
                      <p>{formData.city}, {formData.state} {formData.zipCode}</p>
                      <p>{formData.country}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Items</h3>
                    <div className="space-y-2">
                      {items.map((item) => (
                         <div key={item.product.id} className="flex justify-between text-sm">
                            <span>{item.quantity}x {item.product.name}</span>
                            <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                         </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </CardContent>
            <CardFooter className="flex justify-between">
              {step !== "shipping" ? (
                <Button
                  variant="outline"
                  onClick={() => {
                    if (step === "payment") setStep("shipping")
                    if (step === "review") setStep("payment")
                  }}
                >
                   <ArrowLeft className="mr-2 h-4 w-4" />
                   Back
                </Button>
              ) : (
                 <Button variant="ghost" asChild>
                    <Link href="/cart">Cancel</Link>
                 </Button>
              )}

              {step === "shipping" && (
                <Button onClick={() => setStep("payment")}>
                  Continue to Payment
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
              {step === "payment" && (
                <Button onClick={() => setStep("review")}>
                  Review Order
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
              {step === "review" && (
                <Button onClick={handlePlaceOrder} disabled={isProcessing}>
                  {isProcessing ? "Processing..." : "Place Order"}
                </Button>
              )}
            </CardFooter>
          </Card>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${getSubtotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax</span>
                <span>${getTax().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>${getTotal().toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
