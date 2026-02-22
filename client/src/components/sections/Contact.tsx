import { FadeIn } from "@/components/FadeIn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertInquirySchema, type InsertInquiry } from "@shared/schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCreateInquiry } from "@/hooks/use-inquiries";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

export function Contact() {
  const mutation = useCreateInquiry();

  const form = useForm<InsertInquiry>({
    resolver: zodResolver(insertInquirySchema),
    defaultValues: {
      name: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  function onSubmit(data: InsertInquiry) {
    mutation.mutate(data, {
      onSuccess: () => form.reset(),
    });
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-background relative border-t border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <FadeIn>
              <span className="uppercase tracking-[0.2em] text-primary font-medium text-sm mb-4 block">
                Agendamento
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-foreground mb-8">
                Reserve seu <span className="italic text-secondary">horário</span>
              </h2>
              <p className="text-foreground/70 font-light mb-12">
                Entre em contato conosco pelo WhatsApp para um atendimento imediato ou preencha o formulário e nossa concierge retornará o contato.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-primary shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground uppercase tracking-wider text-sm mb-1">Endereço</h4>
                    <p className="text-muted-foreground font-light">Av. Paulista, 1000 - Bela Vista<br/>São Paulo - SP, 01310-100</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-primary shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground uppercase tracking-wider text-sm mb-1">Telefone / WhatsApp</h4>
                    <p className="text-muted-foreground font-light">+55 44 9999-9999</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-primary shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground uppercase tracking-wider text-sm mb-1">Horário de Atendimento</h4>
                    <p className="text-muted-foreground font-light">Segunda a Sexta: 08:00 às 19:00<br/>Sábado: 08:00 às 13:00</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Contact Form */}
          <div className="bg-card p-8 md:p-12 shadow-xl shadow-black/5 border border-border/50 rounded-sm">
            <FadeIn delay={0.2}>
              <h3 className="font-display text-2xl text-foreground mb-8">Envie uma mensagem</h3>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider text-foreground/80">Nome Completo</FormLabel>
                        <FormControl>
                          <Input placeholder="Seu nome" {...field} className="bg-transparent border-border/50 rounded-none focus-visible:border-primary focus-visible:ring-0" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-wider text-foreground/80">Telefone / WhatsApp</FormLabel>
                          <FormControl>
                            <Input placeholder="(00) 00000-0000" {...field} className="bg-transparent border-border/50 rounded-none focus-visible:border-primary focus-visible:ring-0" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="service"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-wider text-foreground/80">Tratamento de Interesse</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value || ""}>
                            <FormControl>
                              <SelectTrigger className="bg-transparent border-border/50 rounded-none focus:ring-0 focus:border-primary">
                                <SelectValue placeholder="Selecione..." />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="lentes">Lentes de Contato</SelectItem>
                              <SelectItem value="implantes">Implantes</SelectItem>
                              <SelectItem value="harmonizacao">Harmonização Facial</SelectItem>
                              <SelectItem value="ortodontia">Ortodontia</SelectItem>
                              <SelectItem value="clareamento">Clareamento</SelectItem>
                              <SelectItem value="outro">Outro / Não sei</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider text-foreground/80">Mensagem (Opcional)</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Como podemos ajudar?" 
                            className="resize-none bg-transparent border-border/50 rounded-none focus-visible:border-primary focus-visible:ring-0 min-h-[120px]" 
                            {...field} 
                            value={field.value || ""}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-none py-6 uppercase tracking-widest text-xs font-semibold shadow-lg transition-all"
                    disabled={mutation.isPending}
                  >
                    {mutation.isPending ? "Enviando..." : "Enviar Mensagem"}
                  </Button>
                </form>
              </Form>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
