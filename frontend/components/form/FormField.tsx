import React from 'react';
import { useFormContext, Controller, type FieldPath, type FieldValues } from 'react-hook-form';

interface FormFieldProps<T extends FieldValues> {
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
  type?: string;
  options?: { label: string; value: string | number }[];
  description?: string;
}

export function FormField<T extends FieldValues>({
  name,
  label,
  placeholder,
  type = 'text',
  options,
  description,
}: FormFieldProps<T>) {
  const { control, formState: { errors } } = useFormContext<T>();
  const error = errors[name]?.message as string | undefined;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-bold text-slate-200">{label}</span>
          
          {type === 'select' && options ? (
            <select
              {...field}
              className={`w-full rounded-2xl border bg-white/5 px-4 py-3 text-slate-200 outline-none transition focus:border-cyan-400 focus:bg-white/10 ${
                error ? 'border-red-500' : 'border-white/10'
              }`}
            >
              <option value="" disabled className="text-slate-800">Select...</option>
              {options.map((opt) => (
                <option key={opt.value} value={opt.value} className="text-slate-800">
                  {opt.label}
                </option>
              ))}
            </select>
          ) : type === 'textarea' ? (
            <textarea
              {...field}
              placeholder={placeholder}
              className={`w-full rounded-2xl border bg-white/5 px-4 py-3 text-slate-200 outline-none transition focus:border-cyan-400 focus:bg-white/10 min-h-[100px] ${
                error ? 'border-red-500' : 'border-white/10'
              }`}
            />
          ) : (
            <input
              {...field}
              type={type}
              placeholder={placeholder}
              value={field.value ?? ''}
              className={`w-full rounded-2xl border bg-white/5 px-4 py-3 text-slate-200 outline-none transition focus:border-cyan-400 focus:bg-white/10 ${
                error ? 'border-red-500' : 'border-white/10'
              }`}
            />
          )}

          {description && !error && (
            <span className="text-xs text-slate-400">{description}</span>
          )}
          
          {error && (
            <span className="text-xs font-bold text-red-400 flex items-center gap-1">
              {error}
            </span>
          )}
        </label>
      )}
    />
  );
}
