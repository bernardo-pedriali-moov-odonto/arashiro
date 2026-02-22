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
import { MapPin, Phone, Clock } from "lucide-react";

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
    <section id="contact" className="py-24 md:py-32 bg-[#FAF8F4] relative border-t border-[#C6A35A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <FadeIn>
              <span className="uppercase tracking-[0.2em] text-[#C6A35A] font-medium text-xs mb-4 block">
                CONTATO
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-[#2B2B2B] mb-8">
                Reserve seu <span className="italic text-[#C6A35A]">horário</span>
              </h2>
              <p className="text-[#6F6B64] font-light mb-12 text-lg leading-relaxed">
                Entre em contato conosco pelo WhatsApp para um atendimento imediato ou preencha o formulário e nossa concierge retornará o contato.
              </p>

              <div className="space-y-10">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-full bg-[#F2EDE4] flex items-center justify-center text-[#C6A35A] shrink-0 shadow-sm">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#2B2B2B] uppercase tracking-widest text-xs mb-2">Unidade Foz do Iguaçu</h4>
                    <p className="text-[#6F6B64] font-light">Avenida jose maria de brito 1474<br/>Foz do Iguaçu – PR – 85864320</p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-full bg-[#F2EDE4] flex items-center justify-center text-[#C6A35A] shrink-0 shadow-sm">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#2B2B2B] uppercase tracking-widest text-xs mb-2">WhatsApp</h4>
                    <p className="text-[#6F6B64] font-light">(45) 99149-1003</p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-full bg-[#F2EDE4] flex items-center justify-center text-[#C6A35A] shrink-0 shadow-sm">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#2B2B2B] uppercase tracking-widest text-xs mb-2">Atendimento</h4>
                    <p className="text-[#6F6B64] font-light">Segunda a Sexta: 08:00 às 19:00<br/>Sábado: 08:00 às 13:00</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Contact Card */}
          <div className="bg-[#FAF8F4] p-8 md:p-12 shadow-[0_8px_40px_rgba(43,43,43,0.08)] border border-[#C6A35A]/10 rounded-[16px]">
            <FadeIn delay={0.2}>
              <div className="mb-10 text-center">
                <h3 className="font-display text-3xl text-[#2B2B2B] mb-2">Agendar Avaliação</h3>
                <p className="text-[#6F6B64] text-sm">✓ Pronto para dar o primeiro passo?</p>
              </div>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[11px] uppercase tracking-widest text-[#2B2B2B]">Nome Completo</FormLabel>
                        <FormControl>
                          <Input placeholder="Seu nome" {...field} className="bg-transparent border-b border-[#CFCAC3] border-t-0 border-x-0 rounded-none px-0 focus-visible:border-[#C6A35A] focus-visible:ring-0 transition-colors" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[11px] uppercase tracking-widest text-[#2B2B2B]">WhatsApp</FormLabel>
                          <FormControl>
                            <Input placeholder="(00) 00000-0000" {...field} className="bg-transparent border-b border-[#CFCAC3] border-t-0 border-x-0 rounded-none px-0 focus-visible:border-[#C6A35A] focus-visible:ring-0 transition-colors" />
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
                          <FormLabel className="text-[11px] uppercase tracking-widest text-[#2B2B2B]">Interesse</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value || ""}>
                            <FormControl>
                              <SelectTrigger className="bg-transparent border-b border-[#CFCAC3] border-t-0 border-x-0 rounded-none px-0 focus:ring-0 focus:border-[#C6A35A] transition-colors">
                                <SelectValue placeholder="Selecione..." />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="implantes">Implantes Dentários</SelectItem>
                              <SelectItem value="ortodontia">Ortodontia Digital</SelectItem>
                              <SelectItem value="clareamento">Clareamento Dental</SelectItem>
                              <SelectItem value="estetica">Estética Orofacial</SelectItem>
                              <SelectItem value="geral">Clínico Geral</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button 
                    asChild
                    className="w-full bg-[#C6A35A] hover:bg-[#A8843F] text-[#FAF8F4] rounded-full py-8 uppercase tracking-widest text-xs font-semibold shadow-lg transition-all"
                    disabled={mutation.isPending}
                  >
                    <a href="https://wa.me/5545991491003?text=Ol%C3%A1%2C%20vim%20pelo%20o%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o." target="_blank" rel="noopener noreferrer">
                      {mutation.isPending ? "Processando..." : "Agendar Minha Avaliação →"}
                    </a>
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
