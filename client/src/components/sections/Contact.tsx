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
    <section id="contact" data-nav-theme="light" className="py-28 md:py-36 bg-white relative border-t border-[#07285A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <FadeIn>
               <span className="editorial-label mb-4 block">
                CONTATO
              </span>
               <h2 className="section-title text-[#07285A] mb-8">
                 Reserve seu <span className="display-serif italic text-[#F9D27A]">horário.</span>
              </h2>
               <p className="text-[#07285A]/75 mb-12 text-lg leading-relaxed max-w-lg">
                 Fale com nossa equipe pelo WhatsApp ou envie seus dados. Vamos entender o que você procura e indicar o próximo passo com calma.
              </p>

              <div className="space-y-10">
                <div className="flex items-start gap-5">
                   <div className="w-12 h-12 rounded-full bg-[#F9D27A] flex items-center justify-center text-[#07285A] shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#07285A] uppercase tracking-[0.16em] text-[10px] mb-2">Instituto Blanche</h4>
                    <p className="text-[#07285A]/75">Rua Padre Anchieta, 771 – Curitiba – PR<br/>Agende seu horário pelo WhatsApp</p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                   <div className="w-12 h-12 rounded-full bg-[#F9D27A] flex items-center justify-center text-[#07285A] shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                   <h4 className="font-semibold text-[#07285A] uppercase tracking-[0.16em] text-[10px] mb-2">WhatsApp</h4>
                    <p className="text-[#07285A]/75">(41) 99243-8487</p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                   <div className="w-12 h-12 rounded-full bg-[#F9D27A] flex items-center justify-center text-[#07285A] shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                   <h4 className="font-semibold text-[#07285A] uppercase tracking-[0.16em] text-[10px] mb-2">Atendimento</h4>
                   <p className="text-[#07285A]/75">Segunda a sexta: 08:00 às 19:00<br/>Sábado: 08:00 às 13:00</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Contact Card */}
           <div className="bg-white p-8 md:p-12 shadow-[0_20px_60px_rgba(7,40,90,0.1)] border border-[#07285A]/10 rounded-[28px]">
            <FadeIn delay={0.2}>
              <div className="mb-10 text-center">
                 <h3 className="text-3xl font-medium text-[#07285A] mb-2">Agendar avaliação</h3>
                 <p className="text-[#07285A]/75 text-sm">Pronto para dar o primeiro passo?</p>
              </div>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                           <FormLabel className="text-[10px] uppercase tracking-[0.16em] text-[#07285A]">Nome completo</FormLabel>
                        <FormControl>
                           <Input placeholder="Seu nome" {...field} className="bg-transparent border-b border-[#07285A]/20 border-t-0 border-x-0 rounded-none px-0 focus-visible:border-[#F9D27A] focus-visible:ring-0 transition-colors" />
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
                           <FormLabel className="text-[10px] uppercase tracking-[0.16em] text-[#07285A]">WhatsApp</FormLabel>
                          <FormControl>
                            <Input placeholder="(00) 00000-0000" {...field} className="bg-transparent border-b border-[#07285A]/20 border-t-0 border-x-0 rounded-none px-0 focus-visible:border-[#F9D27A] focus-visible:ring-0 transition-colors" />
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
                           <FormLabel className="text-[10px] uppercase tracking-[0.16em] text-[#07285A]">Interesse</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value || ""}>
                            <FormControl>
                             <SelectTrigger className="bg-transparent border-b border-[#07285A]/20 border-t-0 border-x-0 rounded-none px-0 focus:ring-0 focus:border-[#F9D27A] transition-colors">
                                <SelectValue placeholder="Selecione..." />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                           <SelectItem value="cirurgia-orofacial">Cirurgia Estética Orofacial</SelectItem>
                           <SelectItem value="proteses">Próteses Dentárias</SelectItem>
                           <SelectItem value="implantes">Implantes Dentários</SelectItem>
                           <SelectItem value="odontopediatria">Odontopediatria</SelectItem>
                           <SelectItem value="endodontia">Endodontia</SelectItem>
                           <SelectItem value="periodontia">Periodontia</SelectItem>
                           <SelectItem value="ortodontia">Ortodontia</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                   <Button
                     type="submit"
                     className="w-full bg-[#F9D27A] hover:bg-[#07285A] text-[#07285A] hover:text-white rounded-full py-7 uppercase tracking-[0.16em] text-[10px] font-semibold shadow-lg transition-all"
                    disabled={mutation.isPending}
                  >
                     {mutation.isPending ? "Enviando..." : "Enviar solicitação →"}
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
