import { useForm, type UseFormProps } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';

interface UseZodFormProps<S extends z.ZodType<any, any, any>> extends Omit<UseFormProps<z.infer<S>>, 'resolver'> {
  schema: S;
}

export function useZodForm<S extends z.ZodType<any, any, any>>({
  schema,
  ...formProps
}: UseZodFormProps<S>) {
  return useForm<z.infer<S>>({
    ...formProps,
    resolver: zodResolver(schema) as any,
  });
}
