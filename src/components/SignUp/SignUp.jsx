import styles from './SignUp.module.css'
import Input from '../UI/Input/Input.jsx'
import Checkbox from '../UI/Checkbox/Checkbox.jsx'
import Button from '../UI/Button/Button.jsx'
import useSignUp from './useSignUp.js'

function SignUp() {
  const {
    form,
    errors,
    handleChange,
    submit,
    showPassword,
    setShowPassword,
    showConfirm,
    setShowConfirm,
  } = useSignUp()

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.logoCircle}>
          <svg
            className={styles.logoIcon}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z"
              fill="white"
            />
            <path
              d="M20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
              fill="white"
            />
          </svg>
        </div>

        <h2 className={styles.title}>Create Your Account</h2>
      </div>

      <form className={styles.form} onSubmit={submit} noValidate>
        <div>
          <div className={styles.fieldLabel}>Full Name</div>
          <Input
            name="name"
            placeholder="John Doe"
            value={form.name}
            onChange={handleChange}
            hasError={!!errors.name}
          />
          {errors.name && (
            <div className={styles.fieldError}>{errors.name}</div>
          )}
        </div>

        <div>
          <div className={styles.fieldLabel} style={{ marginTop: 10 }}>
            Email Address
          </div>
          <Input
            name="email"
            placeholder="johndoe@gmail.com"
            value={form.email}
            onChange={handleChange}
            hasError={!!errors.email}
          />
          {errors.email && (
            <div className={styles.fieldError}>{errors.email}</div>
          )}
        </div>

        <div>
          <div className={styles.fieldLabel} style={{ marginTop: 10 }}>
            Password
          </div>
          <Input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            hasError={!!errors.password}
            show={showPassword}
            onToggle={() => setShowPassword((s) => !s)}
          />
          {errors.password && (
            <div className={styles.fieldError}>{errors.password}</div>
          )}
        </div>

        <div>
          <div className={styles.fieldLabel} style={{ marginTop: 10 }}>
            Confirm Password
          </div>
          <Input
            name="confirm"
            type="password"
            placeholder="Confirm password"
            value={form.confirm}
            onChange={handleChange}
            hasError={!!errors.confirm}
            show={showConfirm}
            onToggle={() => setShowConfirm((s) => !s)}
          />
          {errors.confirm && (
            <div className={styles.fieldError}>{errors.confirm}</div>
          )}
        </div>

        <label className={styles.checkboxRow}>
          <Checkbox name="agree" checked={form.agree} onChange={handleChange} />
          <span>I Agree All Statements In Terms Of Service</span>
        </label>
        {errors.agree && (
          <div className={styles.fieldError}>{errors.agree}</div>
        )}

        <div className={styles.actions}>
          <Button type="submit">Sign Up</Button>
        </div>

        <div className={styles.signin}>
          I'm already a member! <a href="#">Sign In</a>
        </div>
      </form>
    </div>
  )
}

export default SignUp
