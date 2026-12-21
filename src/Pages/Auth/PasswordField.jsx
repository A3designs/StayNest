import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import FormField, { inputClass } from '../../Components/Common/FormField'

function PasswordField({ id, label, name, value, onChange, autoComplete }) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)

  return (
    <FormField id={id} label={label}>
      <div className='relative'>
        <input
          id={id}
          name={name}
          type={isPasswordVisible ? 'text' : 'password'}
          autoComplete={autoComplete}
          required
          value={value}
          onChange={onChange}
          className={`${inputClass} pr-12`}
        />
        <button
          type='button'
          aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
          aria-pressed={isPasswordVisible}
          onClick={() => setIsPasswordVisible((previous) => !previous)}
          className='absolute right-2 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-lg text-primary/70 transition hover:bg-accent/10 hover:text-accent'
        >
          {isPasswordVisible ? <EyeOff size={19} /> : <Eye size={19} />}
        </button>
      </div>
    </FormField>
  )
}

export default PasswordField
