"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, User, Mail, Phone, Calendar, DollarSign } from "lucide-react"

export function QuoteForm() {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    entreprise: "",
    service: "",
    budget: "",
    delai: "",
    description: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const whatsappNumber = "22991263768" // ← Mets ton numéro WhatsApp ici

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Construire le message
    const text = `
📌 Nouvelle demande de devis :
👤 Nom : ${formData.nom} ${formData.prenom}
📧 Email : ${formData.email}
📞 Téléphone : ${formData.telephone || "Non renseigné"}
🏢 Entreprise : ${formData.entreprise || "Non renseignée"}
🛠 Service : ${formData.service}
💰 Budget : ${formData.budget || "À discuter"}
⏳ Délai : ${formData.delai || "Non précisé"}
📝 Description :
${formData.description}
    `

    // Redirection vers WhatsApp
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`
    window.open(url, "_blank")

    setIsSubmitted(true)

    // Reset après 3s
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        nom: "",
        prenom: "",
        email: "",
        telephone: "",
        entreprise: "",
        service: "",
        budget: "",
        delai: "",
        description: "",
      })
    }, 3000)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  if (isSubmitted) {
    return (
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-foreground mb-4">Demande envoyée via WhatsApp ✅</h2>
          <p className="text-muted-foreground mb-8">
            Merci pour votre demande de devis. Vous serez recontacté rapidement sur WhatsApp.
          </p>
          <Button
            onClick={() => setIsSubmitted(false)}
            className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8 py-3"
          >
            Nouvelle demande
          </Button>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-display">
            Demande de <span className="text-orange-500">Devis</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Partagez-nous votre projet et recevez un devis personnalisé sous 24h
          </p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center text-foreground">
              Décrivez votre projet
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Infos personnelles */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Nom *
                  </label>
                  <Input
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    required
                    placeholder="Votre nom"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Prénom *</label>
                  <Input
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleChange}
                    required
                    placeholder="Votre prénom"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email *
                  </label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="votre@email.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Téléphone
                  </label>
                  <Input
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleChange}
                    placeholder="06 12 34 56 78"
                  />
                </div>
              </div>

              {/* Détails projet */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Service souhaité *</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border rounded-lg bg-background text-foreground"
                  >
                    <option value="">Sélectionnez un service</option>
                    <option value="design-graphique">Design Graphique</option>
                    <option value="montage-video">Montage Vidéo</option>
                    <option value="developpement-web">Développement Web</option>
                    <option value="pack-complet">Pack Complet</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    Budget estimé
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg bg-background text-foreground"
                  >
                    <option value="">Sélectionnez votre budget</option>
                    <option value="500-1000">5000f - 10 000f</option>
                    <option value="1000-2500">10 000f - 15 000f</option>
                    <option value="5000+">15 000f+</option>
                    <option value="a-discuter">À discuter</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Délai souhaité
                </label>
                <select
                  name="delai"
                  value={formData.delai}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg bg-background text-foreground"
                >
                  <option value="">Sélectionnez un délai</option>
                  <option value="urgent">Urgent (moins d'1 semaine)</option>
                  <option value="1-2-semaines">1-2 semaines</option>
                  <option value="1-mois">1 mois</option>
                  <option value="2-3-mois">2-3 mois</option>
                  <option value="flexible">Flexible</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Description du projet *</label>
                <Textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="Décrivez votre projet en détail..."
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white rounded-full py-4 text-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                Envoyer ma demande de devis via WhatsApp
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
