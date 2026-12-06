// Adicione aqui apenas depoimentos reais. Com o array vazio, a seção não aparece.
export type Testimonial = {
  name: string;
  role: string; // cargo ou empresa
  text: string;
  photo?: string; // URL da foto (opcional)
  screenshot?: string; // URL do print de conversa (opcional)
};

export const testimonials: Testimonial[] = [];
