import * as React from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Phone, Mail, Building2 } from "lucide-react"

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const body = `
Name: ${formData.get('name')}
Company: ${formData.get('company')}
Phone: ${formData.get('phone')}
Interest: ${formData.get('interest')}

Message:
${formData.get('message')}
    `;
    window.location.href = `mailto:s.fashionmarks@gmail.com?subject=Inquiry from Website&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen flex flex-col pt-[72px]">
      <Header />
      
      <main className="flex-1 bg-white">
        <div className="bg-gray-50 border-b border-gray-100 py-16">
          <div className="container mx-auto px-4 md:px-6">
            <h1 className="text-4xl font-bold tracking-tight mb-4 text-foreground">Contact Us</h1>
            <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
              Request a quote, ask for samples, or discuss your production needs with our commercial team.
            </p>
          </div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Form */}
            <div className="bg-white border border-gray-200 p-8 rounded-sm shadow-sm">
              <h2 className="text-2xl font-bold mb-6">Send an Inquiry</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold text-foreground">Name</label>
                    <Input id="name" name="name" required placeholder="John Doe" className="rounded-sm" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="company" className="text-sm font-semibold text-foreground">Company</label>
                    <Input id="company" name="company" placeholder="Acme Corp" className="rounded-sm" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-foreground">Email</label>
                    <Input id="email" name="email" type="email" required placeholder="john@example.com" className="rounded-sm" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-semibold text-foreground">Phone</label>
                    <Input id="phone" name="phone" placeholder="+1 234 567 890" className="rounded-sm" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="interest" className="text-sm font-semibold text-foreground">Product Interest</label>
                  <Select name="interest">
                    <SelectTrigger className="rounded-sm">
                      <SelectValue placeholder="Select a product category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="printed-labels">Printed Labels</SelectItem>
                      <SelectItem value="woven-labels">Woven Labels</SelectItem>
                      <SelectItem value="hang-tags">Hang Tags</SelectItem>
                      <SelectItem value="price-tags">Price Tags & Stickers</SelectItem>
                      <SelectItem value="packaging">Polybag & Packaging</SelectItem>
                      <SelectItem value="other">Other Inquiry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-foreground">Message</label>
                  <Textarea id="message" name="message" required placeholder="Details about your requirements, volume, or timeline..." className="min-h-[120px] rounded-sm" />
                </div>

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white rounded-sm h-12 text-base font-bold">
                  Send Message
                </Button>
              </form>
            </div>

            {/* Details */}
            <div className="space-y-12">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gray-50 rounded-full text-primary shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Head Office & Factory</h3>
                    <address className="not-italic text-gray-600 leading-relaxed">
                      244, New Circular Road<br/>
                      Bara Moghbazar<br/>
                      Dhaka-1217, Bangladesh
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gray-50 rounded-full text-primary shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Phone</h3>
                    <p className="text-gray-600 space-y-1">
                      <a href="tel:+880248312072" className="block hover:text-primary transition-colors">+88-02-48312072</a>
                      <a href="tel:+880258313654" className="block hover:text-primary transition-colors">+88-02-58313654</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gray-50 rounded-full text-primary shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Email</h3>
                    <p className="text-gray-600">
                      <a href="mailto:s.fashionmarks@gmail.com" className="hover:text-primary transition-colors">s.fashionmarks@gmail.com</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gray-50 rounded-full text-primary shrink-0">
                    <Building2 size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Banking Information</h3>
                    <p className="text-gray-600">
                      Mercantile Bank Ltd<br/>
                      Mogh Bazar Branch
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="aspect-video bg-gray-100 rounded-sm border border-gray-200 relative overflow-hidden">
                <iframe 
                  title="Map showing Dhaka-1217"
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }}
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps/embed/v1/place?key=placeholder&q=Moghbazar,Dhaka,Bangladesh"
                  className="absolute inset-0 grayscale contrast-125"
                ></iframe>
                <div className="absolute inset-0 flex items-center justify-center bg-gray-200/80 backdrop-blur-sm">
                  <div className="text-center">
                    <MapPin className="mx-auto text-primary mb-2" size={32} />
                    <span className="font-semibold text-gray-700">Map view available locally</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}