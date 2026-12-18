import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import FormField, { inputClass } from '../../Components/UI/FormField'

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
          className='absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-primary/70 transition hover:bg-sage/30 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
        >
          {isPasswordVisible ? <EyeOff size={19} /> : <Eye size={19} />}
        </button>
      </div>
    </FormField>
  )
}

export default PasswordField
