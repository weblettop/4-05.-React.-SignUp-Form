import { useState } from 'react'

import { validateEmail, validatePassword } from './validators.js'

function useSignUp() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
    agree: false,
  })

  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function validate() {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Full name is required'
    if (!validateEmail(form.email)) newErrors.email = 'Email is invalid'
    if (!validatePassword(form.password))
      newErrors.password =
        'Password must be at least 6 characters and contain letters and numbers'
    if (form.password !== form.confirm)
      newErrors.confirm = 'Passwords do not match'
    if (!form.agree) newErrors.agree = 'You must agree to data processing'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function submit(e) {
    if (e && typeof e.preventDefault === 'function') e.preventDefault()
    if (!validate()) return
    console.log('Form submitted:', {
      name: form.name,
      email: form.email,
    })

    setForm((prev) => ({
      ...prev,
      name: '',
      email: '',
      password: '',
      confirm: '',
      agree: false,
    }))
  }

  return {
    form,
    errors,
    handleChange,
    submit,
    showPassword,
    setShowPassword,
    showConfirm,
    setShowConfirm,
  }
}

export default useSignUp;
