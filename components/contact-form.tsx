"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Send, CheckCircle } from "lucide-react"

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const whatsappNumber = "22991263768" // ← Mets ton numéro ici

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Construire le message pour WhatsApp
    const text = `👤 Nom: ${formData.name}\n📧 Email: ${formData.email}\n💬 Message: ${formData.message}`

    // Ouvrir WhatsApp avec message pré-rempli
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`
    window.open(url, "_blank")

    setIsSubmitted(true)

    // Réinitialiser le formulaire
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: "", email: "", message: "" })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  if (isSubmitted) {
    return (
      <section className="py-24 lg:py-32 bg-muted/30 flex items-center justify-center">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="font-heading font-bold text-2xl text-foreground mb-4">Message envoyé via WhatsApp !</h3>
          <p className="text-muted-foreground">
            Merci pour votre message. Nous vous recontacterons dans les plus brefs délais.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="py-24 lg:py-32 bg-muted/30">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-border/50 shadow-lg">
          <CardHeader className="text-center pb-8">
            <CardTitle className="font-heading font-bold text-2xl text-foreground">
              Envoyez-nous un message
            </CardTitle>
            <p className="text-muted-foreground">
              Décrivez-nous votre projet et nous vous proposerons la solution idéale
            </p>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium text-foreground">
                  Nom complet *
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Votre nom et prénom"
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-foreground">
                  Adresse email *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="votre@email.com"
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-sm font-medium text-foreground">
                  Votre message *
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Décrivez-nous votre projet, vos besoins, votre budget approximatif..."
                  className="w-full min-h-[120px] resize-none"
                />
              </div>

              <div className="pt-4">
                <Button type="submit" size="lg" className="w-full group">
                  <Send className="mr-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  Envoyer via WhatsApp
                </Button>
              </div>

              <p className="text-xs text-muted-foreground text-center">
                En envoyant ce formulaire, vous serez redirigé vers WhatsApp pour confirmer l’envoi de votre message.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
