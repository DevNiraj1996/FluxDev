import React from 'react';

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  fullWidth?: boolean;
}

export const FormInput = React.forwardRef<HTMLInputElement, FormInputProps>(
  ({ label, error, helperText, required, fullWidth = true, className = '', ...props }, ref) => {
    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {label && (
          <label className="block text-sm font-medium text-slate-700 mb-2">
            {label}
            {required && <span className="text-red-600 ml-1">*</span>}
          </label>
        )}
        <input
          ref={ref}
          className={`
            w-full px-4 py-2 border rounded-lg font-medium
            text-slate-900 placeholder-slate-500
            border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200
            transition-colors duration-200
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-200' : ''}
            disabled:bg-slate-50 disabled:cursor-not-allowed
            ${className}
          `}
          {...props}
        />
        {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
        {helperText && !error && <p className="text-slate-500 text-sm mt-1">{helperText}</p>}
      </div>
    );
  }
);

FormInput.displayName = 'FormInput';

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  fullWidth?: boolean;
  options: Array<{ value: string | number; label: string }>;
}

export const FormSelect = React.forwardRef<HTMLSelectElement, FormSelectProps>(
  ({ label, error, helperText, required, fullWidth = true, options, className = '', ...props }, ref) => {
    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {label && (
          <label className="block text-sm font-medium text-slate-700 mb-2">
            {label}
            {required && <span className="text-red-600 ml-1">*</span>}
          </label>
        )}
        <select
          ref={ref}
          className={`
            w-full px-4 py-2 border rounded-lg font-medium
            text-slate-900 placeholder-slate-500
            border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200
            transition-colors duration-200
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-200' : ''}
            disabled:bg-slate-50 disabled:cursor-not-allowed
            ${className}
          `}
          {...props}
        >
          <option value="">Select an option</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
        {helperText && !error && <p className="text-slate-500 text-sm mt-1">{helperText}</p>}
      </div>
    );
  }
);

FormSelect.displayName = 'FormSelect';

interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  fullWidth?: boolean;
  maxCharacters?: number;
}

export const FormTextarea = React.forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  ({ label, error, helperText, required, fullWidth = true, maxCharacters, className = '', ...props }, ref) => {
    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {label && (
          <label className="block text-sm font-medium text-slate-700 mb-2">
            {label}
            {required && <span className="text-red-600 ml-1">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          className={`
            w-full px-4 py-2 border rounded-lg font-medium
            text-slate-900 placeholder-slate-500
            border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200
            transition-colors duration-200 resize-none
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-200' : ''}
            disabled:bg-slate-50 disabled:cursor-not-allowed
            ${className}
          `}
          {...props}
        />
        <div className="flex justify-between items-center mt-1">
          <div>
            {error && <p className="text-red-600 text-sm">{error}</p>}
            {helperText && !error && <p className="text-slate-500 text-sm">{helperText}</p>}
          </div>
          {maxCharacters && (
            <p className="text-slate-500 text-sm">
              {(props.value as string)?.length || 0}/{maxCharacters}
            </p>
          )}
        </div>
      </div>
    );
  }
);

FormTextarea.displayName = 'FormTextarea';
