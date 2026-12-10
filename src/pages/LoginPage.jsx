import { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, InputGroup } from 'react-bootstrap';
import { Eye, EyeOff, Check, AlertCircle } from 'lucide-react';
import { getSupabaseClient } from '../supabaseClient';

const LoginPage = () => {
  const [activeTab, setActiveTab] = useState('login'); // 'login' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const triggerToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !email.includes('@')) {
      triggerToast('error', 'Please enter a valid email address.');
      return;
    }

    if (activeTab === 'signup') {
      if (!name.trim()) {
        triggerToast('error', 'Please enter your full name.');
        return;
      }
      if (!mobile.trim()) {
        triggerToast('error', 'Please enter your mobile number.');
        return;
      }
      if (password.length < 6) {
        triggerToast('error', 'Password must be at least 6 characters.');
        return;
      }
      if (password !== confirmPassword) {
        triggerToast('error', 'Passwords do not match.');
        return;
      }
    } else {
      if (password.length < 6) {
        triggerToast('error', 'Password must be at least 6 characters.');
        return;
      }
    }

    setIsLoading(true);
    try {
      const supabase = getSupabaseClient();

      if (activeTab === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;

        triggerToast('success', 'Signed in successfully.');
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: name,
              mobile,
              role: 'patient',
              signup_source: 'public_patient_form',
            },
          },
        });
        if (error) throw error;

        if (data?.session) {
          triggerToast('success', 'Account created successfully.');
        } else {
          triggerToast('success', 'Account created! Check your email to confirm, then log in.');
          setActiveTab('login');
        }
      }
    } catch (error) {
      triggerToast('error', error instanceof Error ? error.message : 'Unable to complete authentication.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!resetEmail || !resetEmail.includes('@')) {
      triggerToast('error', 'Please enter a valid email address for reset.');
      return;
    }

    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase.auth.resetPasswordForEmail(resetEmail, {
        redirectTo: `${window.location.origin}${import.meta.env.BASE_URL}#/login`,
      });
      if (error) throw error;

      triggerToast('success', `Password reset instructions sent to ${resetEmail}`);
      setIsForgotPassword(false);
      setResetEmail('');
    } catch (error) {
      triggerToast('error', error instanceof Error ? error.message : 'Unable to send password reset instructions.');
    }
  };

  return (
    // <div className="w-100 py-4 bg-light bg-opacity-50">
    <div className="w-100 py-4" style={{ backgroundColor: "#faf8f0" }}>
      {/* Toast Notification */}
      {toast && (
        <div
          className="position-fixed top-0 end-0 m-3 d-flex align-items-center gap-3 px-3 py-2 bg-white border rounded-3 shadow"
          style={{ zIndex: 1050, maxWidth: '340px' }}
        >
          {toast.type === 'success' ? (
            <div className="rounded-circle bg-success bg-opacity-10 text-success d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: '28px', height: '28px' }}>
              <Check size={14} />
            </div>
          ) : (
            <div className="rounded-circle bg-danger bg-opacity-10 text-danger d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: '28px', height: '28px' }}>
              <AlertCircle size={14} />
            </div>
          )}
          <p className="small fw-medium text-dark mb-0 pe-2">{toast.message}</p>
          <button type="button" onClick={() => setToast(null)} className="btn btn-link text-secondary p-0 ms-auto text-decoration-none">
            <span style={{ fontSize: '18px', lineHeight: 1 }}>×</span>
          </button>
        </div>
      )}

      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={4}>
            <Card className="border-0 shadow-sm rounded-4 p-2 p-sm-3">
              <Card.Body className="py-1">
                {isForgotPassword ? (
                  /* Forgot Password View */
                  <div>
                    <button
                      type="button"
                      onClick={() => setIsForgotPassword(false)}
                      className="btn btn-link p-0 text-decoration-none fw-semibold d-inline-flex align-items-center gap-1 mb-3"
                      style={{ color: '#6E48C9', fontSize: '0.875rem' }}
                    >
                      <span style={{ fontSize: '18px', lineHeight: 1 }}>←</span> Back to log in
                    </button>

                    <div className="mb-3">
                      <h2 className="h5 fw-bold text-dark mb-1">Reset password</h2>
                      <p className="small text-muted mb-0">We'll send you reset instructions.</p>
                    </div>

                    <Form onSubmit={handleResetPassword}>
                      <Form.Group className="mb-3" controlId="resetEmail">
                        <Form.Control
                          type="email"
                          value={resetEmail}
                          onChange={(e) => setResetEmail(e.target.value)}
                          placeholder="Email address"
                          className="py-2"
                        />
                      </Form.Group>
                      <Button type="submit" className="w-100 py-2 fw-semibold border-0" style={{ backgroundColor: '#6E48C9' }}>
                        Send reset link
                      </Button>
                    </Form>
                  </div>
                ) : (
                  /* Auth View */
                  <div>
                    {/* Heading */}
                    <div className="text-center mb-2">
                      <h2 className="h5 fw-bold text-dark mb-0" style={{ fontSize: '1.1rem' }}>
                        {activeTab === 'signup' ? 'Create your account' : 'Welcome back'}
                      </h2>
                      <p className="small text-muted mb-0" style={{ fontSize: '0.8rem' }}>
                        {activeTab === 'signup' ? 'Enter your details to get started' : 'Sign in to continue to your account'}
                      </p>
                    </div>

                    {/* Tab Switcher */}
                    <div className="bg-light p-1 rounded-3 d-flex border mb-2">
                      <button
                        type="button"
                        onClick={() => setActiveTab('signup')}
                        className={`btn btn-sm flex-fill py-1.5 fw-semibold rounded-2 border-0 ${activeTab === 'signup' ? 'bg-white text-dark shadow-sm' : 'text-muted'}`}
                        style={{ fontSize: '0.875rem' }}
                      >
                        Sign up
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('login')}
                        className={`btn btn-sm flex-fill py-1.5 fw-semibold rounded-2 border-0 ${activeTab === 'login' ? 'bg-white text-dark shadow-sm' : 'text-muted'}`}
                        style={{ fontSize: '0.875rem' }}
                      >
                        Sign In
                      </button>
                    </div>

                    <Form onSubmit={handleSubmit}>
                      {/* Full Name - Only on Signup, placeholder on Login for fixed height */}
                      {activeTab === 'signup' ? (
                        <Form.Group className="mb-1" controlId="signupName">
                          <Form.Control
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Full Name"
                            className="py-2 login-form-control"
                            style={{ fontSize: '0.9rem', color: '#495057' }}
                          />
                        </Form.Group>
                      ) : (
                        <div className="mb-1" style={{ height: '42px' }} />
                      )}

                      {/* Mobile Number - Only on Signup, placeholder on Login for fixed height */}
                      {activeTab === 'signup' ? (
                        <Form.Group className="mb-2" controlId="signupMobile">
                          <Form.Control
                            type="tel"
                            required
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value)}
                            placeholder="Mobile Number"
                            className="py-2 login-form-control"
                            style={{ fontSize: '0.9rem', color: '#495057' }}
                          />
                        </Form.Group>
                      ) : (
                        <div className="mb-1" style={{ height: '42px' }} />
                      )}

                      {/* Email */}
                      <Form.Group className="mb-2" controlId="authEmail">
                        <Form.Control
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Email"
                          className="py-2 login-form-control"
                          style={{ fontSize: '0.9rem', color: '#495057' }}
                        />
                      </Form.Group>

                      {/* Password */}
                      <Form.Group className="mb-2" controlId="authPassword">
                        <InputGroup>
                          <Form.Control
                            type={showPassword ? 'text' : 'password'}
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                            className="py-2 border-end-0 login-form-control"
                            style={{ fontSize: '0.9rem', color: '#495057' }}
                          />
                          <Button
                            variant="outline-secondary"
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="border-start-0 bg-white text-secondary"
                            style={{ borderColor: '#dee2e6', padding: '0 0.75rem' }}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                          >
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </Button>
                        </InputGroup>
                      </Form.Group>

                      {/* Confirm Password - Only on Signup, placeholder on Login for fixed height */}
                      {activeTab === 'signup' ? (
                        <Form.Group className="mb-2" controlId="confirmPassword">
                          <InputGroup>
                            <Form.Control
                              type={showConfirmPassword ? 'text' : 'password'}
                              required
                              value={confirmPassword}
                              onChange={(e) => setConfirmPassword(e.target.value)}
                              placeholder="Confirm Password"
                              className="py-2 border-end-0 login-form-control"
                              style={{ fontSize: '0.9rem', color: '#495057' }}
                            />
                            <Button
                              variant="outline-secondary"
                              type="button"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="border-start-0 bg-white text-secondary"
                              style={{ borderColor: '#dee2e6', padding: '0 0.75rem' }}
                              aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                            >
                              {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </Button>
                          </InputGroup>
                        </Form.Group>
                      ) : (
                        <div className="mb-1" style={{ height: '42px' }} />
                      )}

                      {/* Primary Action Button */}
                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-100 py-2 fw-semibold border-0 mb-1 d-flex align-items-center justify-content-center gap-2"
                        style={{ backgroundColor: '#6E48C9', fontSize: '0.9rem' }}
                      >
                        {isLoading ? (
                          <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                        ) : (
                          <span>{activeTab === 'login' ? 'Sign in' : 'Create Account'}</span>
                        )}
                      </Button>

                      {/* Footer Prompt with Forgot Password below */}
                      <div className="text-center">
                        <p className="small text-muted mb-0" style={{ fontSize: '0.8rem' }}>
                          {activeTab === 'login' ? (
                            <>
                              Don't have an account?{' '}
                              <button
                                type="button"
                                onClick={() => setActiveTab('signup')}
                                className="btn btn-link p-0 fw-semibold text-decoration-none align-baseline"
                                style={{ color: '#6E48C9', fontSize: '0.8rem' }}
                              >
                                Sign up
                              </button>
                            </>
                          ) : (
                            <>
                              Already have an account?{' '}
                              <button
                                type="button"
                                onClick={() => setActiveTab('login')}
                                className="btn btn-link p-0 fw-semibold text-decoration-none align-baseline"
                                style={{ color: '#6E48C9', fontSize: '0.8rem' }}
                              >
                                Sign In
                              </button>
                            </>
                          )}
                        </p>
                        {activeTab === 'login' && (
                          <button
                            type="button"
                            onClick={() => setIsForgotPassword(true)}
                            className="btn btn-link p-0 small fw-semibold text-decoration-none"
                            style={{ color: '#6E48C9', fontSize: '0.8rem' }}
                          >
                            Forgot password?
                          </button>
                        )}
                      </div>
                    </Form>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>


    </div>
  );
};

export default LoginPage;